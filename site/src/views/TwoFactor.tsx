import { useState } from 'react';
import { Button, CardHeader, InlineError, IChart, IChevronRight, IKey, IMail, IPhone } from '@pipeville/ui';
import { AuthShell, DigitsInput } from './_auth';

type Method = 'totp' | 'email' | 'recovery';

const intro: Record<Method, React.ReactNode> = {
  totp: <>Enter the 6-digit code from your authenticator app.</>,
  email: <>We emailed a 6-digit code to <b>ma•••@pipeville.net</b>. It expires in 10 minutes.</>,
  recovery: <>Enter one of the recovery codes you saved when you turned on two-step verification. Each works once.</>,
};

/** Second sign-in step. Any code other than 123456 is rejected, so the error state is easy to see. */
export default function TwoFactor() {
  const [method, setMethod] = useState<Method>('totp');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const verify = () => {
    if (method !== 'recovery' && code.length !== 6) { setErr('Enter all 6 digits.'); return; }
    setBusy(true); setErr(null);
    setTimeout(() => {
      setBusy(false);
      if (code !== '123456') { setErr("That code didn't work. 4 attempts left before you have to sign in again."); setCode(''); }
    }, 600);
  };

  const others = (['totp', 'email', 'recovery'] as Method[]).filter((m) => m !== method);

  return (
    <AuthShell>
      <div className="auth-card">
        <CardHeader
          above={<span className="context-pill"><IChart size={12} />Continuing to Analytics</span>}
          title={method === 'recovery' ? 'Use a recovery code' : 'Two-step verification'}
          subtitle={intro[method]}
        />
        <form onSubmit={(e) => { e.preventDefault(); verify(); }}>
          {method === 'recovery' ? (
            <div className="field">
              <label className="lbl" htmlFor="rc">Recovery code</label>
              <input id="rc" className="code-in recovery" placeholder="xxxxx-xxxxx" value={code} onChange={(e) => setCode(e.target.value)} aria-invalid={err ? true : undefined} />
            </div>
          ) : (
            <fieldset style={{ border: 0, margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
              <legend className="lbl" style={{ padding: 0, marginBottom: 8 }}>{method === 'email' ? 'Email code' : 'Authentication code'}</legend>
              <DigitsInput key={method} value={code} onChange={(v) => { setCode(v); setErr(null); }} invalid={!!err} />
            </fieldset>
          )}
          {err && <InlineError>{err}</InlineError>}
          {method === 'email' && <p className="mut" style={{ marginTop: -4 }}>Didn’t get it? <span>Resend in <span className="mono">0:24</span></span></p>}
          <Button type="submit" block busy={busy}>Verify</Button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="eyebrow">Other ways to verify</span>
          {others.map((m) => (
            <button key={m} type="button" className="alt" onClick={() => { setMethod(m); setCode(''); setErr(null); }}>
              {m === 'totp' ? <IPhone size={18} style={{ color: 'var(--muted)' }} /> : m === 'email' ? <IMail size={18} style={{ color: 'var(--muted)' }} /> : <IKey size={18} style={{ color: 'var(--muted)' }} />}
              <span className="grow">
                {m === 'totp' && 'Use your authenticator app'}
                {m === 'email' && <>Email me a code <span className="sub">· ma•••@pipeville.net</span></>}
                {m === 'recovery' && 'Use a recovery code'}
              </span>
              <IChevronRight size={14} style={{ color: 'var(--faint)' }} />
            </button>
          ))}
        </div>
        <p className="auth-note" style={{ marginTop: -4 }}><Button variant="ghost" style={{ fontSize: 13 }}>Cancel and return to Analytics</Button></p>
      </div>
    </AuthShell>
  );
}
