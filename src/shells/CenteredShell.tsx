import type { ReactNode } from 'react';
import { ThemeToggle } from '../components/Brand';
import { Spinner } from '../components/feedback';
import { cx } from '../provider';

/** Centered single-column layout for sign-in style flows: brand on top, cards in the middle, a footer line. */
export function CenteredShell({ brand, tools, top, footer, children }: {
  brand: ReactNode;
  /** Right side of the brand row. Default: a compact theme toggle. Pass null to hide. */
  tools?: ReactNode;
  /** Rendered between the brand row and the main column (e.g. a notice). */
  top?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const t = tools === undefined ? <ThemeToggle compact /> : tools;
  return (
    <div className="auth">
      <div className="centered-top">
        {brand}
        {t && <span className="centered-tools">{t}</span>}
      </div>
      {top}
      <main className="centered-main">{children}</main>
      {footer && <p className="auth-foot">{footer}</p>}
    </div>
  );
}

/** The card used inside CenteredShell. */
export function AuthCard({ wide, center, className, children }: { wide?: boolean; center?: boolean; className?: string; children: ReactNode }) {
  return <div className={cx('auth-card', wide && 'wide', center && 'center', className)}>{children}</div>;
}

/** Whole-page loading state. */
export function FullPageLoader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="auth" style={{ justifyContent: 'center' }} aria-busy="true">
      <span style={{ color: 'var(--muted)', display: 'inline-flex', gap: 10, alignItems: 'center', fontSize: 13 }}>
        <Spinner label="Loading" /> {label}
      </span>
    </div>
  );
}

/** Card-sized loading placeholder that keeps the layout stable. */
export function CardLoader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="auth-card" aria-busy="true" style={{ alignItems: 'center', padding: '48px 28px', color: 'var(--muted)' }}>
      <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center', fontSize: 13 }}><Spinner label={label} />{label}</span>
    </div>
  );
}
