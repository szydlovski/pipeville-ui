import { Alert } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <Alert title="Incorrect email or password.">Check both and try again.</Alert>
      <Alert kind="ok" title="Two-step verification is on.">One last step.</Alert>
      <Alert kind="info">Sign-in links only work for 10 minutes.</Alert>
      <Alert kind="warn">Locked after too many failed sign-ins until <b>Today 15:42</b>.</Alert>
    </div>
  );
}
