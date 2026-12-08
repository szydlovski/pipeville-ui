import { useState, type FormEvent } from 'react';
import { Alert, Button, Field } from '@pipeville/ui';
import { AuthShell } from './_auth';

/** Direct sign-in for the account and admin pages. Try any password except "porcelain" to see the error state. */
export default function SignIn() {
  const [email, setEmail] = useState('maya@pipeville.net');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [bad, setBad] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setBad(false);
    setTimeout(() => { setBusy(false); if (password !== 'porcelain') { setBad(true); setPassword(''); } }, 700);
  };

  return (
    <AuthShell>
      <div className="auth-card">
        <h1 className="auth-title">Sign in</h1>
        {bad && <Alert title="Incorrect email or password.">Check both and try again.</Alert>}
        <form onSubmit={submit}>
          <Field label="Email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} spellCheck={false} />
          <Field label="Password" type="password" autoComplete="current-password" required autoFocus value={password}
            onChange={(e) => setPassword(e.target.value)} aria-invalid={bad || undefined}
            aside={<a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13 }}>Forgot password?</a>} />
          <Button type="submit" block busy={busy} style={{ marginTop: 4 }}>Sign in</Button>
        </form>
        <p className="auth-note">Access is by invitation. Ask your admin for one.</p>
      </div>
    </AuthShell>
  );
}
