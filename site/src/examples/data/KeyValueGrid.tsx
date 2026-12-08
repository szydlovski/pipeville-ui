import { Card, Chip, ChipList, CopyButton, KeyValue } from '@pipeville/ui';

export default function Example() {
  return (
    <Card style={{ width: '100%' }}>
      <KeyValue layout="grid" label="Client ID" style={{ borderTop: 0 }}>
        <span className="hstack">grafana<CopyButton value="grafana" iconOnly ariaLabel="Copy client ID" /></span>
      </KeyValue>
      <KeyValue layout="grid" label="Redirect URIs">
        <div>https://grafana.pipeville.io/login/generic_oauth</div>
        <div>https://grafana.pipeville.io/login</div>
      </KeyValue>
      <KeyValue layout="grid" label="Scopes" plain>
        <ChipList>{['openid', 'profile', 'email', 'groups'].map((s) => <Chip key={s}>{s}</Chip>)}</ChipList>
      </KeyValue>
      <KeyValue layout="grid" label="Description" plain><span className="text-sm">Dashboards for the ops team.</span></KeyValue>
    </Card>
  );
}
