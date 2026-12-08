import { Button, ButtonLink, CardHeader, IBan } from '@pipeville/ui';
import { AuthShell } from './_auth';

/** Signed in, but no group grants this app. */
export default function AccessDenied() {
  return (
    <AuthShell>
      <div className="auth-card">
        <span className="square-icon bad"><IBan size={20} /></span>
        <CardHeader title="You don't have access to Grafana"
          subtitle="You're signed in, but none of your groups are allowed to use this app. Ask an admin to add you to a group that can." />
        <div className="panel">
          <div className="panel-row"><span>App</span><span style={{ fontWeight: 500 }}>Grafana</span></div>
          <div className="panel-row"><span>Signed in as</span><span className="trunc">priya@pipeville.net</span></div>
        </div>
        <div className="grid-2" style={{ gap: 8 }}>
          <Button variant="secondary">Back to Grafana</Button>
          <ButtonLink href="/account">My account</ButtonLink>
        </div>
        <p className="mono" style={{ fontSize: 12, color: 'var(--faint)', textAlign: 'center' }}>ref 8f2c41d09ab3 · access_denied</p>
      </div>
    </AuthShell>
  );
}
