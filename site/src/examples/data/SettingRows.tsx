import { useState } from 'react';
import { Button, Card, SectionHeader, SettingRow, Switch } from '@pipeville/ui';

export default function Example() {
  const [on, setOn] = useState(true);
  return (
    <div className="stack" style={{ width: '100%', maxWidth: 420, gap: 16 }}>
      <Card>
        <SectionHeader title="Notifications" />
        <SettingRow title="Sign-in alerts" description="Email me when a new device signs in." action={<Switch label="Sign-in alerts" checked={on} onChange={setOn} />} />
      </Card>
      <Card danger>
        <SectionHeader title="Danger zone" />
        <SettingRow danger title="Rotate secret" description="Grafana stops signing in until updated." action={<Button variant="secondary" size="sm">Rotate</Button>} />
        <SettingRow danger title="Delete client" description="Revokes all tokens. Can't be undone." action={<Button variant="danger" size="sm">Delete</Button>} />
      </Card>
    </div>
  );
}
