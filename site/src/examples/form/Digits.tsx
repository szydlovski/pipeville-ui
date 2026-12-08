import { useState } from 'react';
import { DigitsInput, InlineError } from '@pipeville/ui';

export default function Example() {
  const [code, setCode] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const check = (v: string) => setErr(v === '123456' ? null : 'That code didn’t work. Try 123456.');
  return (
    <div className="stack" style={{ gap: 10 }}>
      <DigitsInput value={code} onChange={(v) => { setCode(v); setErr(null); }} onComplete={check} invalid={!!err} />
      {err && <InlineError>{err}</InlineError>}
      {code === '123456' && <span className="mut">Verified.</span>}
    </div>
  );
}
