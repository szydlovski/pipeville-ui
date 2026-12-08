import { Button, Spinner } from '@pipeville/ui';

export default function Example() {
  return (
    <>
      <Spinner label="Loading" />
      <span style={{ display: 'inline-flex', gap: 10, alignItems: 'center', color: 'var(--muted)', fontSize: 13 }}>
        <Spinner /> Loading sign-in…
      </span>
      <span style={{ color: 'var(--accent)' }}><Spinner /></span>
      <Button variant="secondary" size="sm" busy>Sending</Button>
    </>
  );
}
