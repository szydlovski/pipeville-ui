import { Card, KeyValue, SectionHeader, Switch } from '@pipeville/ui';
import { useState } from 'react';

export default function Example() {
  const [admin, setAdmin] = useState(false);
  return (
    <Card style={{ width: '100%', maxWidth: 360 }}>
      <SectionHeader title="Details" />
      <KeyValue label="Created">3 Nov 2026</KeyValue>
      <KeyValue label="Last sign-in">4 min ago</KeyValue>
      <KeyValue label="Email verified">Yes</KeyValue>
      <KeyValue label="Administrator" style={{ alignItems: 'center' }}>
        <Switch label="Administrator" checked={admin} onChange={setAdmin} />
      </KeyValue>
    </Card>
  );
}
