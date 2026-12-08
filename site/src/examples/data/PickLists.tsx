import { useState } from 'react';
import { Avatar, Pill, PickItem, PickList } from '@pipeville/ui';

const PEOPLE = [
  { id: '1', name: 'Maya Lindqvist', email: 'maya@pipeville.io', ini: 'ML' },
  { id: '2', name: 'Tomasz Wrona', email: 'tomasz@pipeville.io', ini: 'TW' },
  { id: '3', name: 'Leo Martin', email: 'leo@pipeville.io', ini: 'LM', disabled: true },
];

export default function Example() {
  const [members, setMembers] = useState<string[]>(['1']);
  return (
    <div style={{ width: 400 }}>
      <PickList>
        {PEOPLE.map((p) => (
          <PickItem key={p.id} disabled={members.includes(p.id)} onClick={() => setMembers((m) => [...m, p.id])}>
            <Avatar initials={p.ini} size="sm" />
            <span className="grow trunc">{p.name} <span className="mut">{p.email}</span></span>
            {members.includes(p.id) ? <span className="mut">Member</span> : p.disabled ? <Pill>Disabled</Pill> : null}
          </PickItem>
        ))}
      </PickList>
    </div>
  );
}
