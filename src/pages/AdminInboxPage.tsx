import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { Download, LogOut, RefreshCw, Search, Trash2 } from 'lucide-react';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  INQUIRY_LIMITS,
  OperationType,
} from '../lib/firebase';
import { PageMeta } from '../components/PageMeta';

type InquiryStatus = 'new' | 'reviewing' | 'replied' | 'archived';

interface InquiryRecord {
  id: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  industry: string;
  services: string[];
  budget: string;
  details: string;
  source: string;
  status: InquiryStatus;
  adminNotes: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

const STATUS_OPTIONS: InquiryStatus[] = ['new', 'reviewing', 'replied', 'archived'];

const STATUS_STYLES: Record<InquiryStatus, string> = {
  new: 'text-[#32A9FF]',
  reviewing: 'text-[#D9A52A]',
  replied: 'text-emerald-300',
  archived: 'text-[#98A6BD]',
};

function formatDate(ts?: Timestamp | null): string {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return 'Unknown';
  }
}

export function AdminInboxPage() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<InquiryStatus>('new');
  const [draftNotes, setDraftNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthError(null);
      if (!nextUser) {
        setIsAuthorized(false);
        setInquiries([]);
        setAuthReady(true);
        return;
      }

      const matchesBootstrapped =
        nextUser.emailVerified && nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL;

      if (matchesBootstrapped) {
        setIsAuthorized(true);
        setAuthReady(true);
        return;
      }

      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAuthorized(adminSnap.exists());
      } catch {
        setIsAuthorized(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const fetchInquiries = useCallback(async () => {
    if (!authReady || !user || !isAuthorized) return;
    setLoading(true);
    setLoadError(null);
    const path = 'inquiries';
    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      const rows: InquiryRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          fullName: String(data.fullName ?? ''),
          companyName: String(data.companyName ?? ''),
          email: String(data.email ?? ''),
          phone: String(data.phone ?? ''),
          websiteUrl: String(data.websiteUrl ?? ''),
          industry: String(data.industry ?? ''),
          services: Array.isArray(data.services) ? data.services.map(String) : [],
          budget: String(data.budget ?? ''),
          details: String(data.details ?? ''),
          source: String(data.source ?? 'contact'),
          status: (STATUS_OPTIONS.includes(data.status) ? data.status : 'new') as InquiryStatus,
          adminNotes: String(data.adminNotes ?? ''),
          createdAt: data.createdAt ?? null,
          updatedAt: data.updatedAt ?? null,
        };
      });
      setInquiries(rows);
      if (rows.length > 0 && !selectedId) {
        setSelectedId(rows[0].id);
        setDraftStatus(rows[0].status);
        setDraftNotes(rows[0].adminNotes);
      }
    } catch (err) {
      setLoadError('Could not load inquiries. Verify admin permissions and try again.');
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch {
        // already logged
      }
    } finally {
      setLoading(false);
    }
  }, [authReady, user, isAuthorized, selectedId]);

  useEffect(() => {
    if (authReady && user && isAuthorized) {
      fetchInquiries();
    }
  }, [authReady, user, isAuthorized, fetchInquiries]);

  const selected = useMemo(
    () => inquiries.find((i) => i.id === selectedId) || null,
    [inquiries, selectedId]
  );

  const selectRow = (row: InquiryRecord) => {
    setSelectedId(row.id);
    setDraftStatus(row.status);
    setDraftNotes(row.adminNotes);
    setSaveMessage(null);
    setConfirmDeleteId(null);
  };

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return inquiries.filter((row) => {
      if (statusFilter !== 'all' && row.status !== statusFilter) return false;
      if (!q) return true;
      return (
        row.fullName.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        row.companyName.toLowerCase().includes(q) ||
        row.services.join(' ').toLowerCase().includes(q)
      );
    });
  }, [inquiries, statusFilter, searchTerm]);

  const handleSignIn = async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled or failed.');
    }
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    setSaveMessage(null);
    const cleanNotes = draftNotes.slice(0, INQUIRY_LIMITS.adminNotesMax);
    const path = `inquiries/${selected.id}`;
    try {
      await updateDoc(doc(db, 'inquiries', selected.id), {
        status: draftStatus,
        adminNotes: cleanNotes,
        updatedAt: serverTimestamp(),
      });
      setInquiries((prev) =>
        prev.map((row) =>
          row.id === selected.id
            ? { ...row, status: draftStatus, adminNotes: cleanNotes }
            : row
        )
      );
      setSaveMessage('Changes saved.');
    } catch (err) {
      setSaveMessage('Failed to save changes.');
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch {
        // already logged
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const path = `inquiries/${id}`;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      setInquiries((prev) => {
        const next = prev.filter((r) => r.id !== id);
        if (selectedId === id) {
          setSelectedId(next[0]?.id ?? null);
          if (next[0]) {
            setDraftStatus(next[0].status);
            setDraftNotes(next[0].adminNotes);
          }
        }
        return next;
      });
      setConfirmDeleteId(null);
    } catch (err) {
      setSaveMessage('Failed to delete inquiry.');
      try {
        handleFirestoreError(err, OperationType.DELETE, path);
      } catch {
        // already logged
      }
    }
  };

  const handleExportCsv = () => {
    const escape = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const header = [
      'ID',
      'Status',
      'Source',
      'Full Name',
      'Company',
      'Email',
      'Phone',
      'Website',
      'Industry',
      'Services',
      'Budget',
      'Details',
      'Admin Notes',
      'Created At',
    ];
    const lines = [
      header.join(','),
      ...filtered.map((r) =>
        [
          r.id,
          r.status,
          r.source,
          r.fullName,
          r.companyName,
          r.email,
          r.phone,
          r.websiteUrl,
          r.industry,
          r.services.join('; '),
          r.budget,
          r.details,
          r.adminNotes,
          formatDate(r.createdAt),
        ]
          .map(escape)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dms-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageMeta
        title="Admin Inbox — Mission Control"
        description="Protected inquiry management inbox for Digital Marketing Sword administrators."
      />

      <section className="min-h-[calc(100vh-8rem)] bg-[#05070D] pt-28 pb-16 lg:pt-32 lg:pb-20">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-8">
            <div>
              <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
                Protected Workspace
              </p>
              <h1 className="font-experimental mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Inquiry Admin Inbox
              </h1>
            </div>
            {user && (
              <div className="flex items-center gap-4 text-xs text-[#98A6BD]">
                <span className="truncate max-w-[200px]">{user.email}</span>
                <button
                  type="button"
                  onClick={() => signOut(auth)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/5"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>

          {!authReady ? (
            <div className="py-20 text-center text-sm text-[#98A6BD]">Checking access…</div>
          ) : !user ? (
            <div className="mx-auto mt-16 max-w-md rounded-2xl border border-white/10 bg-[#07152E]/70 p-8 text-center">
              <h2 className="font-display text-2xl font-bold text-white">Administrator Sign-In</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#98A6BD]">
                Sign in with your verified Google admin account to view and manage submitted
                project inquiries.
              </p>
              {authError && <p className="mt-4 text-xs text-red-400">{authError}</p>}
              <button
                type="button"
                onClick={handleSignIn}
                className="mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#1266F1] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0f58d4]"
              >
                Sign in with Google
              </button>
            </div>
          ) : !isAuthorized ? (
            <div className="mx-auto mt-16 max-w-lg rounded-2xl border border-red-400/30 bg-[#07152E]/70 p-8 text-center">
              <h2 className="font-display text-2xl font-bold text-white">Access Restricted</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#98A6BD]">
                The signed-in account ({user.email}) is not authorized as an administrator for this
                inbox. Switch accounts or add this UID to the <code className="font-mono text-[#32A9FF]">admins</code> roster in Firestore.
              </p>
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="mt-6 cursor-pointer rounded-full border border-white/20 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/5"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="mt-8 space-y-6">
              {/* Controls bar */}
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#07152E] p-1.5 w-fit">
                  {(['all', ...STATUS_OPTIONS] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold capitalize whitespace-nowrap shrink-0 transition-colors ${
                        statusFilter === st ? 'bg-[#1266F1] text-white' : 'text-[#98A6BD] hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#98A6BD]" />
                    <input
                      type="search"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search name, email, service…"
                      className="rounded-xl border border-white/15 bg-[#07152E] pl-9 pr-4 py-2 text-xs text-white placeholder:text-[#98A6BD]/60 focus:outline-none focus:ring-2 focus:ring-[#1266F1]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={fetchInquiries}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-[#07152E] px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/5"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filtered.length === 0}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#D9A52A] px-3.5 py-2 text-xs font-semibold text-[#05070D] hover:bg-[#d29812] disabled:opacity-40"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {loadError && (
                <div className="rounded-xl border border-red-400/30 bg-red-500/10 p-4 text-xs text-red-200">
                  {loadError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* List column */}
                <div className="space-y-3 lg:col-span-5">
                  {loading && inquiries.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#07152E]/50 p-10 text-center text-sm text-[#98A6BD]">
                      Loading inquiries…
                    </div>
                  ) : filtered.length === 0 ? (
                    <div className="rounded-2xl border border-white/10 bg-[#07152E]/50 p-10 text-center text-sm text-[#98A6BD]">
                      No inquiries match this filter yet.
                    </div>
                  ) : (
                    filtered.map((row) => {
                      const active = row.id === selectedId;
                      return (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() => selectRow(row)}
                          className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                            active
                              ? 'border-[#1266F1] bg-[#07152E]'
                              : 'border-white/10 bg-[#07152E]/40 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className={`font-semibold capitalize ${STATUS_STYLES[row.status]}`}>
                              {row.status}
                            </span>
                            <span className="text-[#98A6BD]">{formatDate(row.createdAt)}</span>
                          </div>
                          <p className="font-display mt-1.5 text-lg font-bold text-white truncate">
                            {row.fullName}
                          </p>
                          <p className="text-xs text-[#98A6BD] truncate">
                            {row.companyName ? `${row.companyName} · ` : ''}
                            {row.email}
                          </p>
                          <p className="mt-2 text-[11px] text-[#32A9FF]/85 truncate">
                            {row.services.join(' · ')}
                          </p>
                        </button>
                      );
                    })
                  )}
                </div>

                {/* Detail inspector */}
                <div className="lg:col-span-7">
                  {selected ? (
                    <div className="rounded-2xl border border-white/10 bg-[#07152E]/75 p-7 sm:p-8 space-y-6">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                        <div>
                          <p className="text-xs text-[#98A6BD]">
                            Source: {selected.source} · {formatDate(selected.createdAt)}
                          </p>
                          <h2 className="font-display mt-1 text-2xl font-extrabold text-white">
                            {selected.fullName}
                          </h2>
                          <p className="mt-1 text-sm text-[#32A9FF]">{selected.email}</p>
                        </div>

                        {confirmDeleteId === selected.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDelete(selected.id)}
                              className="cursor-pointer rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-500"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="cursor-pointer rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(selected.id)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#98A6BD] hover:border-red-400/50 hover:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete</span>
                          </button>
                        )}
                      </div>

                      <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-[#98A6BD]">Company</dt>
                          <dd className="mt-1 text-white">{selected.companyName || '—'}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#98A6BD]">Phone</dt>
                          <dd className="mt-1 text-white">{selected.phone || '—'}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#98A6BD]">Website</dt>
                          <dd className="mt-1 text-white break-all">{selected.websiteUrl || '—'}</dd>
                        </div>
                        <div>
                          <dt className="text-xs text-[#98A6BD]">Industry / Budget</dt>
                          <dd className="mt-1 text-white">
                            {selected.industry || '—'} · {selected.budget || '—'}
                          </dd>
                        </div>
                      </dl>

                      <div className="border-t border-white/10 pt-5">
                        <p className="text-xs font-semibold text-[#32A9FF]">Requested Services</p>
                        <p className="mt-1.5 text-sm text-white">{selected.services.join(' · ')}</p>
                      </div>

                      <div className="border-t border-white/10 pt-5">
                        <p className="text-xs font-semibold text-[#32A9FF]">Project Details</p>
                        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-white/90">
                          {selected.details}
                        </p>
                      </div>

                      <div className="space-y-4 border-t border-white/10 pt-6">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div className="sm:col-span-1">
                            <label htmlFor="statusSelect" className="text-xs font-semibold text-white">
                              Workflow Status
                            </label>
                            <select
                              id="statusSelect"
                              value={draftStatus}
                              onChange={(e) => setDraftStatus(e.target.value as InquiryStatus)}
                              className="mt-2 w-full rounded-xl border border-white/15 bg-[#05070D] px-3 py-2.5 text-xs text-white capitalize focus:outline-none focus:ring-2 focus:ring-[#1266F1]"
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt} className="bg-[#05070D]">
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label htmlFor="adminNotes" className="text-xs font-semibold text-white">
                              Internal Follow-Up Notes
                            </label>
                            <textarea
                              id="adminNotes"
                              rows={3}
                              maxLength={INQUIRY_LIMITS.adminNotesMax}
                              value={draftNotes}
                              onChange={(e) => setDraftNotes(e.target.value)}
                              placeholder="Log discovery call dates, next actions, or proposal status…"
                              className="mt-2 w-full rounded-xl border border-white/15 bg-[#05070D] px-3.5 py-2.5 text-xs text-white placeholder:text-[#98A6BD]/60 focus:outline-none focus:ring-2 focus:ring-[#1266F1]"
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs text-[#D9A52A]">{saveMessage || ''}</p>
                          <button
                            type="button"
                            disabled={saving}
                            onClick={handleSave}
                            className="cursor-pointer rounded-full bg-[#1266F1] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0f58d4] disabled:opacity-60"
                          >
                            {saving ? 'Saving…' : 'Save Updates'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-white/10 bg-[#07152E]/40 p-12 text-center text-sm text-[#98A6BD]">
                      Select an inquiry to inspect full details and manage follow-up notes.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
