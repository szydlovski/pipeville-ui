import { Button, Card, SectionHeader } from '@pipeville/ui';

export default function Example() {
  return (
    <Card as="section" danger style={{ width: '100%', maxWidth: 420 }}>
      <SectionHeader title="Danger zone" />
      <div className="danger-row">
        <div className="grow" style={{ fontSize: 13 }}>
          <div style={{ fontWeight: 500 }}>Delete user</div>
          <div className="mut" style={{ fontSize: 12 }}>Removes the account and ends every session. Can't be undone.</div>
        </div>
        <Button variant="danger" size="sm">Delete</Button>
      </div>
    </Card>
  );
}
