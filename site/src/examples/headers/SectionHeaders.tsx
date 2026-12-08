import { Button, SectionHeader } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card"><SectionHeader title="Sessions" count={3} actions={<Button variant="secondary" size="xs">Sign out everywhere</Button>} /></div>
      <div className="card"><SectionHeader title="Two-step verification" actions={<span className="status-on"><span className="dot dot-ok" />On</span>} /></div>
      <div className="card"><SectionHeader title="Profile" lg actions={<Button size="sm">Save</Button>} /></div>
    </div>
  );
}
