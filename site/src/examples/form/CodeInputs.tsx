import { useState } from 'react';
import { CodeInput } from '@pipeville/ui';

export default function Example() {
  const [totp, setTotp] = useState('');
  const [rc, setRc] = useState('');
  const shown = totp.length > 3 ? `${totp.slice(0, 3)} ${totp.slice(3)}` : totp;
  return (
    <div className="stack" style={{ width: 320, gap: 16 }}>
      <div className="field">
        <label className="lbl" htmlFor="ex-totp">Authenticator code</label>
        <CodeInput id="ex-totp" inputMode="numeric" placeholder="000 000" value={shown} onChange={(e) => setTotp(e.target.value.replace(/\D/g, '').slice(0, 6))} />
      </div>
      <div className="field">
        <label className="lbl" htmlFor="ex-rc">Recovery code</label>
        <CodeInput id="ex-rc" compact placeholder="xxxxx-xxxxx" value={rc} onChange={(e) => setRc(e.target.value)} invalid={rc.length > 11} />
      </div>
    </div>
  );
}
