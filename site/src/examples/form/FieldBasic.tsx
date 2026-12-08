import { useState } from 'react';
import { Field } from '@pipeville/ui';

export default function Example() {
  const [name, setName] = useState('Maya Lindqvist');
  return (
    <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Field label="Name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      <Field label="Email" type="email" placeholder="you@pipeville.net" />
    </div>
  );
}
