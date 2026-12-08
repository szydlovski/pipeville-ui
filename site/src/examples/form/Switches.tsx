import { useState } from 'react';
import { Switch } from '@pipeville/ui';

export default function Example() {
  const [email, setEmail] = useState(true);
  const [admin, setAdmin] = useState(false);
  return (
    <div className="card" style={{ width: 380 }}>
      <div className="kv" style={{ alignItems: 'center', borderTop: 0 }}>
        <span>Email codes <span className="mut">({email ? 'on' : 'off'})</span></span>
        <Switch label="Email codes" checked={email} onChange={setEmail} />
      </div>
      <div className="kv" style={{ alignItems: 'center' }}>
        <span>Administrator</span>
        <Switch label="Administrator" checked={admin} onChange={setAdmin} />
      </div>
      <div className="kv" style={{ alignItems: 'center' }}>
        <span className="mut">Disabled</span>
        <Switch label="Disabled example" checked disabled onChange={() => {}} />
      </div>
    </div>
  );
}
