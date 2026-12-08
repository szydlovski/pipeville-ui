import { useState } from 'react';
import { applyTheme, getTheme, ThemeToggle, type Theme } from '@pipeville/ui';

export default function Example() {
  const [theme, setTheme] = useState<Theme>(getTheme);
  const pick = (t: Theme) => { applyTheme(t); setTheme(t); };
  return (
    <>
      <ThemeToggle />
      <ThemeToggle compact />
      <div role="tablist" aria-label="Theme" className="seg">
        {(['system', 'light', 'dark'] as Theme[]).map((t) => (
          <button key={t} role="tab" type="button" aria-selected={theme === t} onClick={() => pick(t)}>{t}</button>
        ))}
      </div>
    </>
  );
}
