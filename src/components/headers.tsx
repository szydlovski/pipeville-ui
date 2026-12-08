import type { ReactNode } from 'react';
import { cx } from '../provider';

/** Header of a view inside the sidebar shell: optional breadcrumbs, title, description and actions. */
export function PageHeader({ title, description, actions, crumbs }: { title: ReactNode; description?: ReactNode; actions?: ReactNode; crumbs?: ReactNode }) {
  return (
    <>
      {crumbs && <div className="crumbs">{crumbs}</div>}
      <div className="page-head">
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className="page-head-actions">{actions}</div>}
      </div>
    </>
  );
}

/** Large title for a single-column page (top bar shell). */
export function PageTitle({ title, subtitle }: { title: ReactNode; subtitle?: ReactNode }) {
  return (
    <div className="page-title-block">
      <h1 className="page-title">{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

/** Title block of a centered card (sign-in, reset, consent…). `above` sits over the title, e.g. a context pill. */
export function CardHeader({ title, subtitle, above }: { title: ReactNode; subtitle?: ReactNode; above?: ReactNode }) {
  return (
    <div className="auth-head">
      {above}
      <h1 className="auth-title">{title}</h1>
      {subtitle && <div className="auth-sub">{subtitle}</div>}
    </div>
  );
}

/** Header row of a card section: title (+ optional count) on the left, actions on the right. */
export function SectionHeader({ title, count, actions, id, as: H = 'h2', lg }: {
  title: ReactNode; count?: ReactNode; actions?: ReactNode; id?: string; as?: 'h2' | 'h3'; lg?: boolean;
}) {
  return (
    <div className={cx('sh', lg && 'lg')}>
      <H className={cx('h2', lg && 'lg')} id={id}>{title}{count !== undefined && <> <span className="count">{count}</span></>}</H>
      {actions}
    </div>
  );
}
