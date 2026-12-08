import { Button, ButtonLink, PageHeader, UILink, IPlus } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 32 }}>
      <PageHeader title="Users" description="People who can sign in. App access comes from their groups."
        actions={<ButtonLink size="sm" href="/docs/page-header"><IPlus size={14} />Invite user</ButtonLink>} />
      <PageHeader
        crumbs={<><UILink href="/docs/page-header">Users</UILink><span aria-hidden="true">/</span><span>Jonas Becker</span></>}
        title="Jonas Becker"
        actions={<><Button variant="secondary" size="sm">Edit</Button><Button variant="secondary" size="sm" className="danger">Disable user</Button></>}
      />
    </div>
  );
}
