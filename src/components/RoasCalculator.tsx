import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MagneticButton } from './MagneticButton';

export function RoasCalculator() {
  const navigate = useNavigate();
  const [budget, setBudget] = useState(5000);
  const [cpc, setCpc] = useState(1.8);
  const [cvr, setCvr] = useState(4.0);
  const [closeRate, setCloseRate] = useState(20);
  const [dealValue, setDealValue] = useState(1200);

  const metrics = useMemo(() => {
    const clicks = Math.round(budget / Math.max(cpc, 0.25));
    const leads = Math.max(0, Math.round(clicks * (cvr / 100)));
    const customers = Math.max(0, +(leads * (closeRate / 100)).toFixed(1));
    const revenue = Math.round(customers * dealValue);
    const roas = budget > 0 ? +(revenue / budget).toFixed(2) : 0;
    const cpa = customers > 0 ? Math.round(budget / customers) : 0;
    const cpl = leads > 0 ? Math.round(budget / leads) : 0;
    return { clicks, leads, customers, revenue, roas, cpa, cpl };
  }, [budget, cpc, cvr, closeRate, dealValue]);

  const chartData = [
    { name: 'Monthly Spend', amount: budget, color: '#D9A52A' },
    { name: 'Modelled Revenue', amount: metrics.revenue, color: '#1266F1' },
  ];

  const handleReset = () => {
    setBudget(5000);
    setCpc(1.8);
    setCvr(4.0);
    setCloseRate(20);
    setDealValue(1200);
  };

  const handleSendToContact = () => {
    const summary = `ROAS Calculator Scenario (Illustrative): Monthly ad budget $${budget.toLocaleString()}, est. CPC $${cpc.toFixed(
      2,
    )}, landing CVR ${cvr}%, close rate ${closeRate}%, deal value $${dealValue.toLocaleString()}. Modelled output: ~${metrics.leads.toLocaleString()} leads, ~${metrics.customers} customers, $${metrics.revenue.toLocaleString()} revenue (${metrics.roas}x ROAS).`;
    navigate('/contact', {
      state: {
        source: 'roas-calculator',
        services: ['Performance Marketing', 'Google Ads'],
        details: summary,
      },
    });
  };

  return (
    <section
      id="roas-calculator"
      className="border-t border-white/12 bg-[#05070D] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-[11px] text-[#D9A52A] uppercase">
              Interactive Planning Tool · Illustrative Model
            </p>
            <h2 className="font-experimental mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              ROAS &amp; Ad-Budget Simulator
            </h2>
            <p className="mt-2 max-w-2xl text-xs text-[#98A6BD]">
              Stress-test acquisition assumptions before deploying budget. Outputs are planning
              models—not guaranteed results.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="font-mono-tech inline-flex w-fit cursor-pointer items-center gap-1.5 text-[11px] text-[#32A9FF] uppercase hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset defaults</span>
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sliders */}
          <div className="space-y-6 border border-white/12 bg-[#07152E]/45 p-7 sm:p-9 lg:col-span-6">
            {[
              {
                label: 'Monthly Ad Budget',
                value: `$${budget.toLocaleString()}`,
                min: 1000,
                max: 50000,
                step: 500,
                num: budget,
                set: setBudget,
              },
              {
                label: 'Estimated Cost Per Click (CPC)',
                value: `$${cpc.toFixed(2)}`,
                min: 0.4,
                max: 12,
                step: 0.1,
                num: cpc,
                set: setCpc,
              },
              {
                label: 'Landing Page Conversion Rate',
                value: `${cvr.toFixed(1)}%`,
                min: 0.5,
                max: 15,
                step: 0.5,
                num: cvr,
                set: setCvr,
              },
              {
                label: 'Lead-to-Customer Close Rate',
                value: `${closeRate}%`,
                min: 5,
                max: 60,
                step: 1,
                num: closeRate,
                set: setCloseRate,
              },
              {
                label: 'Average Customer / Deal Value',
                value: `$${dealValue.toLocaleString()}`,
                min: 100,
                max: 15000,
                step: 100,
                num: dealValue,
                set: setDealValue,
              },
            ].map((field) => (
              <div key={field.label}>
                <div className="flex items-center justify-between text-xs">
                  <label className="font-medium text-white">{field.label}</label>
                  <span className="font-mono tabular-nums text-[#D9A52A]">{field.value}</span>
                </div>
                <input
                  type="range"
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={field.num}
                  onChange={(e) => field.set(Number(e.target.value))}
                  aria-label={field.label}
                  className="mt-3 h-1 w-full cursor-pointer appearance-none bg-white/15 accent-[#32A9FF]"
                />
              </div>
            ))}
          </div>

          {/* Modelled Outputs + Chart */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div className="grid grid-cols-2 gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
              {[
                { label: 'Est. Clicks', value: metrics.clicks.toLocaleString() },
                { label: 'Est. Leads', value: metrics.leads.toLocaleString() },
                { label: 'Est. CPL', value: `$${metrics.cpl.toLocaleString()}` },
                { label: 'Est. Customers', value: metrics.customers.toLocaleString() },
                { label: 'Est. CPA', value: `$${metrics.cpa.toLocaleString()}` },
                { label: 'Modelled ROAS', value: `${metrics.roas.toFixed(2)}x` },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#05070D] p-5">
                  <p className="font-mono-tech text-[10px] text-[#98A6BD] uppercase">{stat.label}</p>
                  <p className="font-mono mt-2 text-2xl font-bold tabular-nums text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="border border-white/12 bg-[#07152E]/40 p-6">
              <div className="mb-4 flex items-baseline justify-between">
                <p className="font-mono-tech text-[11px] text-[#32A9FF] uppercase">
                  Spend vs. Modelled Revenue
                </p>
                <p className="font-mono text-xl font-bold tabular-nums text-white">
                  ${metrics.revenue.toLocaleString()}
                </p>
              </div>
              <div className="h-[190px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} layout="vertical" margin={{ left: 16, right: 16 }}>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" horizontal={false} />
                    <XAxis type="number" stroke="#98A6BD" fontSize={11} tickLine={false} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      stroke="#98A6BD"
                      fontSize={11}
                      tickLine={false}
                      width={116}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#05070D',
                        border: '1px solid rgba(50,169,255,0.35)',
                        borderRadius: '0px',
                        color: '#FFFFFF',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="amount" radius={[0, 2, 2, 0]}>
                      {chartData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#98A6BD]">
                Want our strategists to pressure-test this model?
              </p>
              <MagneticButton>
                <button
                  type="button"
                  onClick={handleSendToContact}
                  className="blade-sweep inline-flex cursor-pointer items-center gap-2 border border-[#32A9FF]/70 bg-[#1266F1] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#0f58d4]"
                >
                  <span>Send Scenario to Mission Control</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
