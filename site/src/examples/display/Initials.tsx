import { useState } from 'react';
import { Avatar, Field, initials } from '@pipeville/ui';

export default function Example() {
  const [name, setName] = useState('Hana Kobayashi');
  const [email, setEmail] = useState('ana.sousa@contractor.dev');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, width: '100%', alignItems: 'end' }}>
      <Field label="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <Field label="Email (used when the name is empty)" value={email} onChange={(e) => setEmail(e.target.value)} />
      <span style={{ display: 'flex', gap: 10, alignItems: 'center', height: 40 }}>
        <Avatar initials={initials(name, email)} dark />
        <span className="mono">initials(name, email) → "{initials(name, email)}"</span>
      </span>
    </div>
  );
}
