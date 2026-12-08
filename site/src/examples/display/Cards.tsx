import { Button, Card, SectionHeader, IPlus } from '@pipeville/ui';

export default function Example() {
  return (
    <Card as="section" style={{ width: '100%', maxWidth: 560 }} aria-labelledby="ex-groups">
      <SectionHeader title="Groups" count={2} id="ex-groups" actions={<Button variant="secondary" size="xs"><IPlus size={13} />Add to group</Button>} />
      <div className="row">
        <span className="chip">admins</span>
        <span className="mut grow trunc">Dashboard, Grafana, Pipeville CMS</span>
        <Button variant="ghost">Remove</Button>
      </div>
      <div className="row">
        <span className="chip">ops</span>
        <span className="mut grow trunc">Dashboard, Grafana</span>
        <Button variant="ghost">Remove</Button>
      </div>
      <div className="row foot"><span className="mut">Can sign in to <b style={{ color: 'var(--text)', fontWeight: 500 }}>3 apps</b>.</span></div>
    </Card>
  );
}
