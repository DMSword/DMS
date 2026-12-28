import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';

// Cache extracted transparent PNG data URLs across mounts so the untouched
// official mascot logo is processed at most once per browser session.
let cachedMascotUrl: string | null = null;
let cachedLogoUrl: string | null = null;
let processingPromise: Promise<void> | null = null;

function removeWhiteBgFromLogo(): Promise<void> {
  if (processingPromise) return processingPromise;
  processingPromise = new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve();
          return;
        }
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const visited = new Uint8Array(w * h);
        const queue = new Int32Array(w * h);
        let head = 0;
        let tail = 0;

        const isNearWhite = (idx: number) => {
          const p = idx * 4;
          return data[p] > 236 && data[p + 1] > 236 && data[p + 2] > 236;
        };

        const push = (x: number, y: number) => {
          const idx = y * w + x;
          if (!visited[idx] && isNearWhite(idx)) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        push(0, 0);
        push(w - 1, 0);
        push(0, h - 1);
        push(w - 1, h - 1);
        for (let x = 0; x < w; x += 8) {
          push(x, 0);
          push(x, h - 1);
        }

        while (head < tail) {
          const idx = queue[head++];
          const p = idx * 4;
          data[p + 3] = 0;
          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0) push(x - 1, y);
          if (x < w - 1) push(x + 1, y);
          if (y > 0) push(x, y - 1);
          if (y < h - 1) push(x, y + 1);
        }

        // Feather halo edge softly against dark surfaces
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            if (!visited[idx]) {
              const p = idx * 4;
              const lum = (data[p] + data[p + 1] + data[p + 2]) / 3;
              if (
                lum > 210 &&
                (visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w])
              ) {
                data[p + 3] = Math.round(Math.max(0, Math.min(255, (242 - lum) * 7.5)));
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        // Compute tight bounding box for full logo
        const cropBounds = (minX: number, minY: number, maxX: number, maxY: number) => {
          let bx0 = maxX,
            by0 = maxY,
            bx1 = minX,
            by1 = minY;
          for (let y = minY; y < maxY; y++) {
            for (let x = minX; x < maxX; x++) {
              if (data[(y * w + x) * 4 + 3] > 20) {
                if (x < bx0) bx0 = x;
                if (y < by0) by0 = y;
                if (x > bx1) bx1 = x;
                if (y > by1) by1 = y;
              }
            }
          }
          if (bx1 <= bx0 || by1 <= by0) return null;
          const pad = 8;
          bx0 = Math.max(0, bx0 - pad);
          by0 = Math.max(0, by0 - pad);
          bx1 = Math.min(w, bx1 + pad);
          by1 = Math.min(h, by1 + pad);
          const out = document.createElement('canvas');
          out.width = bx1 - bx0;
          out.height = by1 - by0;
          const octx = out.getContext('2d');
          if (!octx) return null;
          octx.drawImage(canvas, bx0, by0, out.width, out.height, 0, 0, out.width, out.height);
          return out.toDataURL('image/png');
        };

        cachedMascotUrl = cropBounds(0, 0, Math.floor(w * 0.515), h);
        cachedLogoUrl = cropBounds(0, 0, w, h);
      } catch {
        // Fallback keeps original logo file intact
      }
      resolve();
    };
    img.onerror = () => resolve();
    img.src = SITE_CONFIG.logoPath;
  });
  return processingPromise;
}

interface OfficialMascotProps {
  variant?: 'mascot' | 'fullLogo' | 'navMark';
  className?: string;
  alt?: string;
  animated?: boolean;
}

export function OfficialMascot({
  variant = 'mascot',
  className = '',
  alt = 'Digital Marketing Sword mascot wearing a navy suit and sunglasses holding a glowing blue sword',
  animated = false,
}: OfficialMascotProps) {
  const [src, setSrc] = useState<string | null>(
    variant === 'fullLogo' ? cachedLogoUrl : cachedMascotUrl
  );

  useEffect(() => {
    let active = true;
    removeWhiteBgFromLogo().then(() => {
      if (!active) return;
      setSrc(variant === 'fullLogo' ? cachedLogoUrl : cachedMascotUrl);
    });
    return () => {
      active = false;
    };
  }, [variant]);

  if (variant === 'fullLogo') {
    if (!src) {
      return (
        <div
          className={`inline-flex items-center justify-center rounded-xl bg-white p-2 ${className}`}
        >
          <img
            src={SITE_CONFIG.logoPath}
            alt={alt}
            referrerPolicy="no-referrer"
            className="h-full w-auto object-contain"
          />
        </div>
      );
    }
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`object-contain drop-shadow-[0_12px_36px_rgba(18,102,241,0.28)] ${className}`}
      />
    );
  }

  if (variant === 'navMark') {
    return (
      <img
        src={src || SITE_CONFIG.logoPath}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`object-contain ${src ? '' : 'rounded-full bg-white p-0.5'} ${className}`}
      />
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(18,102,241,0.42)_0%,rgba(229,167,25,0.12)_48%,transparent_72%)] blur-2xl ${
          animated ? 'animate-sword-glow' : ''
        }`}
      />
      <img
        src={src || SITE_CONFIG.logoPath}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`relative z-10 h-full w-full object-contain select-none ${
          src
            ? 'drop-shadow-[0_24px_48px_rgba(18,102,241,0.35)]'
            : 'rounded-2xl bg-white p-3'
        } ${animated ? 'animate-float-slow' : ''}`}
      />
    </div>
  );
}
