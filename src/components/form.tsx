import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../provider';

export type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Rendered on the label row, right-aligned (e.g. a "Forgot password?" link). */
  aside?: ReactNode;
  /** Extra classes for the <input>, e.g. 'md', 'sm' or 'mono'. */
  inputClass?: string;
};

/** Labelled text input with hint and error wiring (aria-describedby, aria-invalid). */
export function Field({ label, hint, error, aside, id, inputClass, ...rest }: FieldProps) {
  const auto = useId();
  const fid = id ?? auto;
  const hid = hint ? `${fid}-hint` : undefined;
  const eid = error ? `${fid}-err` : undefined;
  return (
    <div className="field">
      <div className="field-row">
        <label className="lbl" htmlFor={fid}>{label}</label>
        {aside}
      </div>
      <input id={fid} className={cx('in', inputClass)} aria-invalid={error ? true : undefined} aria-describedby={[eid, hid].filter(Boolean).join(' ') || undefined} {...rest} />
      {error && <span id={eid} className="field-error">{error}</span>}
      {hint && <span id={hid} className="hint">{hint}</span>}
    </div>
  );
}

export function Switch({ checked, onChange, label, disabled }: { checked: boolean; onChange: (v: boolean) => void; label: string; disabled?: boolean }) {
  return (
    <label className="switch">
      <input type="checkbox" role="switch" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
      <span className="track" aria-hidden="true" />
      <span className="thumb" aria-hidden="true" />
    </label>
  );
}

export function Checkbox({ children, className, ...rest }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { children: ReactNode }) {
  return (
    <label className={cx('check', className)}>
      <input type="checkbox" {...rest} />
      {children}
    </label>
  );
}
