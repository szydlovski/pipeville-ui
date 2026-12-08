import { useState } from 'react';
import { Button, CardHeader, ICheck } from '@pipeville/ui';
import { AppBanner, AuthShell } from './_auth';

const SCOPES: [string, string][] = [
  ['openid', 'Confirm who you are'],
  ['profile', 'Your name'],
  ['email', 'Your email address'],
  ['groups', 'The groups you belong to'],
];

/** OIDC consent: what the app asks to see, with Allow / Cancel. */
export default function Consent() {
  const [busy, setBusy] = useState<'allow' | 'deny' | null>(null);
  return (
    <AuthShell>
      <div className="auth-card">
        <AppBanner name="Pipeville CMS" uri="https://cms.pipeville.net" />
        <CardHeader title="Allow Pipeville CMS?" subtitle={<>Pipeville CMS is asking to use your Pipeville ID as <b>maya@pipeville.net</b>. It will be able to see:</>} />
        <div className="panel" style={{ gap: 10 }}>
          {SCOPES.map(([s, text]) => (
            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ICheck size={14} style={{ color: 'var(--ok)' }} />
              <span className="grow">{text}</span>
              <span className="chip">{s}</span>
            </div>
          ))}
        </div>
        <div className="grid-2" style={{ gap: 8 }}>
          <Button variant="secondary" busy={busy === 'deny'} disabled={!!busy} onClick={() => setBusy('deny')}>Cancel</Button>
          <Button busy={busy === 'allow'} disabled={!!busy} onClick={() => setBusy('allow')}>Allow</Button>
        </div>
      </div>
    </AuthShell>
  );
}
