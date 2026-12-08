import type { ReactNode } from 'react';
import { cx } from '../provider';

export interface SegmentOption<T extends string> {
  value: T;
  label: ReactNode;
  /** Small monospace count after the label. */
  count?: ReactNode;
  /** Colors the count (e.g. var(--warn) for something needing attention). */
  countColor?: string;
}

/**
 * Pill-shaped segmented control. `kind="tabs"` filters a view (role tablist); `kind="radio"` picks a
 * form value (role radiogroup). Name it with `label` or `labelledBy`.
 */
export function SegmentedControl<T extends string>({ value, onChange, options, kind = 'tabs', label, labelledBy, className }: {
  value: T;
  onChange: (v: T) => void;
  options: SegmentOption<T>[];
  kind?: 'tabs' | 'radio';
  label?: string;
  labelledBy?: string;
  className?: string;
}) {
  const radio = kind === 'radio';
  return (
    <div role={radio ? 'radiogroup' : 'tablist'} aria-label={label} aria-labelledby={labelledBy} className={cx('seg', className)}>
      {options.map((o) => (
        <button key={o.value} type="button" role={radio ? 'radio' : 'tab'}
          aria-selected={o.value === value} aria-checked={radio ? o.value === value : undefined}
          onClick={() => onChange(o.value)}>
          {o.label}
          {o.count !== undefined && <span className="n" style={o.countColor ? { color: o.countColor } : undefined}>{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
