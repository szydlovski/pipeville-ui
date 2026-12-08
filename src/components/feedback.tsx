import type { CSSProperties, ReactNode } from 'react';
import { IAlert, ICheck, IRefresh } from '../icons';
import { useUI } from '../provider';
import { Button } from './Button';

export function Spinner({ label }: { label?: string }) {
  return <span className="spinner" role={label ? 'status' : undefined} aria-label={label} />;
}

export type AlertKind = 'error' | 'ok' | 'info' | 'warn';

export function Alert({ kind = 'error', title, children }: { kind?: AlertKind; title?: ReactNode; children?: ReactNode }) {
  return (
    <div className={`alert alert-${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      {kind === 'ok' ? <ICheck size={16} /> : <IAlert size={16} />}
      <span>{title && <b>{title}</b>} {children}</span>
    </div>
  );
}

/** Error alert for a thrown value; renders nothing when `error` is falsy. */
export function ErrorAlert({ error }: { error: unknown }) {
  const { errorMessage } = useUI();
  if (!error) return null;
  return <Alert>{errorMessage(error)}</Alert>;
}

export function InlineError({ children }: { children: ReactNode }) {
  return <p className="inline-error" role="alert"><IAlert size={16} /><span>{children}</span></p>;
}

export function Skeleton({ w = '100%', h = 14, style }: { w?: number | string; h?: number; style?: CSSProperties }) {
  return <span className="skel" style={{ width: w, height: h, ...style }} aria-hidden="true" />;
}

/** Placeholder list rows (avatar + two lines) while a list loads. */
export function SkeletonRows({ rows = 4, pad = '12px 18px' }: { rows?: number; pad?: string }) {
  return (
    <div aria-busy="true" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: pad, borderTop: i ? '1px solid var(--divider)' : 0 }}>
          <Skeleton w={30} h={30} style={{ borderRadius: 999, flex: 'none' }} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Skeleton w={`${40 + ((i * 17) % 30)}%`} h={12} />
            <Skeleton w={`${25 + ((i * 11) % 20)}%`} h={10} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function Empty({ icon, title, children, action }: { icon?: ReactNode; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="empty">
      {icon && <span className="empty-icon">{icon}</span>}
      <b>{title}</b>
      {children && <span>{children}</span>}
      {action && <div style={{ marginTop: 8 }}>{action}</div>}
    </div>
  );
}

/** Empty-state shaped error for a failed load, with an optional retry. */
export function LoadError({ error, onRetry, title = "Couldn't load this" }: { error: unknown; onRetry?: () => void; title?: ReactNode }) {
  const { errorMessage } = useUI();
  return (
    <div className="empty" role="alert">
      <span className="empty-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}><IAlert size={18} /></span>
      <b>{title}</b>
      <span>{errorMessage(error)}</span>
      {onRetry && <div style={{ marginTop: 8 }}><Button variant="secondary" size="sm" onClick={onRetry}><IRefresh size={14} />Try again</Button></div>}
    </div>
  );
}
