import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../provider';

/**
 * Grid-based data table in a bordered, horizontally scrolling frame. `columns` is a CSS
 * grid-template-columns value shared by every TableHead / TableRow inside.
 */
export function Table({ label, columns, minWidth, className, children }: {
  label: string; columns: string; minWidth?: number; className?: string; children: ReactNode;
}) {
  return (
    <div className="table-wrap">
      <div role="table" aria-label={label} className={className} style={{ '--cols': columns, minWidth } as CSSProperties}>{children}</div>
    </div>
  );
}

/** Header row: one column header per entry (an empty string for icon columns). */
export function TableHead({ columns, style }: { columns: ReactNode[]; style?: CSSProperties }) {
  return (
    <div role="row" className="tr head" style={style}>
      {columns.map((c, i) => <span key={i} role="columnheader">{c}</span>)}
    </div>
  );
}

/** Body row. `dim` greys it out (disabled users, expired invites). */
export function TableRow({ dim, className, ...rest }: HTMLAttributes<HTMLDivElement> & { dim?: boolean }) {
  return <div role="row" className={cx('tr', dim && 'dim', className)} {...rest} />;
}

export function TableCell({ className, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return <span role="cell" className={className} {...rest} />;
}
