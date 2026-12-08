import { useState } from 'react';
import { Button, ErrorAlert } from '@pipeville/ui';

export default function Example() {
  const [error, setError] = useState<unknown>(null);
  const save = () => {
    try {
      throw new Error('That email address is already used by another account.');
    } catch (e) {
      setError(e);
    }
  };
  return (
    <div style={{ width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
      <ErrorAlert error={error} />
      <div style={{ display: 'flex', gap: 8 }}>
        <Button size="sm" onClick={save}>Save</Button>
        <Button size="sm" variant="secondary" onClick={() => setError(null)}>Clear</Button>
      </div>
    </div>
  );
}
