import { useEffect, useRef, type ReactNode } from 'react';
import { AuthCard, Brand, CardHeader, CenteredShell, IAlert } from '@pipeville/ui';
import { appInitials, hostOf } from './_lib';

/** Centered card layout shared by every Pipeville ID sign-in page. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <CenteredShell brand={<Brand tag="id" />} footer={<>id.pipeville.net · v0.1.0</>}>
      {children}
    </CenteredShell>
  );
}

export function ProblemCard({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <AuthCard>
      <span className="square-icon warn"><IAlert size={20} /></span>
      <CardHeader title={title} subtitle={children} />
      {action}
    </AuthCard>
  );
}

export function AppMark({ name, size = 40 }: { name: string; size?: number }) {
  return <span className="app-ini" style={{ width: size, height: size, borderRadius: size / 4 }}>{appInitials(name)}</span>;
}

/** "Sign in to continue to Grafana grafana.pipeville.net" */
export function AppBanner({ name, uri }: { name: string; uri: string }) {
  return (
    <div className="app-banner">
      <AppMark name={name} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <span className="k">Sign in to continue to</span>
        <span className="v">{name}<span className="host">{hostOf(uri)}</span></span>
      </div>
    </div>
  );
}

/** Six single-digit boxes (3 + 3) that behave like one field: typing advances, paste fills, backspace steps back. */
export function DigitsInput({ value, onChange, invalid, autoFocus, label = 'Authentication code' }: {
  value: string; onChange: (v: string) => void; invalid?: boolean; autoFocus?: boolean; label?: string;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length: 6 }, (_, i) => value[i] ?? '');
  useEffect(() => { if (autoFocus) refs.current[0]?.focus(); }, [autoFocus]);
  const set = (next: string, focusAt: number) => {
    onChange(next.replace(/\D/g, '').slice(0, 6));
    refs.current[Math.max(0, Math.min(5, focusAt))]?.focus();
  };
  return (
    <div className="digits" role="group" aria-label={label} aria-invalid={invalid || undefined}>
      {digits.map((d, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i === 3 && <span className="sep" aria-hidden="true" />}
          <input
            ref={(el) => { refs.current[i] = el; }}
            className="dg" inputMode="numeric" maxLength={i === 0 ? 6 : 1} aria-label={`Digit ${i + 1}`} value={d}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, '');
              if (!v) return;
              if (v.length > 1) { set(value.slice(0, i) + v, i + v.length); return; }
              const arr = digits.slice(); arr[i] = v;
              set(arr.join('').slice(0, Math.max(i + 1, value.length)), i + 1);
            }}
            onKeyDown={(e) => {
              if (e.key !== 'Backspace') return;
              e.preventDefault();
              if (d) onChange(value.slice(0, i));
              else if (i > 0) { onChange(value.slice(0, i - 1)); refs.current[i - 1]?.focus(); }
            }}
          />
        </span>
      ))}
    </div>
  );
}
