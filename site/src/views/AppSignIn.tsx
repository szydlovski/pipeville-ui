import { useState } from 'react';
import { Button, Field, initials } from '@pipeville/ui';
import { AppBanner, AuthShell } from './_auth';
import { ME } from './_data';

/** The OIDC sign-in page an app redirects to: app banner, "continue as" for a known session, then the form. */
export default function AppSignIn() {
  const [busy, setBusy] = useState(false);
  return (
    <AuthShell>
      <div className="auth-card">
        <AppBanner name="Grafana" uri="https://grafana.pipeville.net" />
        <h1 className="auth-title">Sign in</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="panel" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <span className="av dark">{initials(ME.name)}</span>
            <div className="grow">
              <div style={{ fontWeight: 500, fontSize: 14 }} className="trunc">{ME.name}</div>
              <div className="mut trunc">{ME.email}</div>
            </div>
          </div>
          <Button block busy={busy} onClick={() => setBusy(true)}>Continue to Grafana as {ME.name.split(' ')[0]}</Button>
          <div className="or">or use another account</div>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <Field label="Email" type="email" autoComplete="username" />
          <Field label="Password" type="password" autoComplete="current-password"
            aside={<a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13 }}>Forgot password?</a>} />
          <Button type="submit" variant="secondary" block style={{ marginTop: 4 }}>Continue to Grafana</Button>
        </form>
        <p className="auth-note">Access is by invitation. Ask your admin for one.</p>
      </div>
    </AuthShell>
  );
}
