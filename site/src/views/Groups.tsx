import { useState } from 'react';
import { Button, ConfirmDialog, Dialog, Empty, Field, SectionHeader, UILink, initials, useToast, IPlus } from '@pipeville/ui';
import { AdminShell, PageHead } from './_admin';
import { GROUPS, appById, membersOf } from './_data';
import { plural } from './_lib';

/** Master-detail: group list on the left, members and allowed apps of the selected group on the right. */
export default function Groups() {
  const toast = useToast();
  const [sel, setSel] = useState(GROUPS[1].id);
  const [dlg, setDlg] = useState<null | 'new' | 'delete'>(null);
  const g = GROUPS.find((x) => x.id === sel)!;
  const members = membersOf(g.id);

  return (
    <AdminShell active="/admin/groups">
      <PageHead title="Groups" description="The only way to grant app access. Need one person in? Make a group of one."
        actions={<Button size="sm" onClick={() => setDlg('new')}><IPlus size={14} />New group</Button>} />
      <div className="cols">
        <div className="card group-list" role="list" aria-label="Groups">
          {GROUPS.map((x) => {
            const n = membersOf(x.id).length;
            return (
              <a key={x.id} role="listitem" className="g" href="#" aria-current={x.id === sel ? 'page' : undefined} onClick={(e) => { e.preventDefault(); setSel(x.id); }}>
                <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 500 }}>{x.name}</span>
                  <span className="mut" style={{ fontSize: 12 }}>{plural(n, 'member')}</span>
                </span>
                <span className="mut trunc" style={{ fontSize: 12 }}>{x.apps.map((a) => appById(a).name).join(', ') || 'No apps'}{n === 1 ? ' · group of one' : ''}</span>
              </a>
            );
          })}
        </div>

        <div className="col-main" style={{ flexBasis: 420 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <h2 className="mono" style={{ fontSize: 20, fontWeight: 500 }}>{g.name}</h2>
            <span className="mut">{g.description || 'No description'} · <span className="mono" style={{ fontSize: 12 }}>{g.id}</span></span>
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <Button variant="secondary" size="sm">Edit</Button>
              <Button variant="secondary" size="sm" className="danger" onClick={() => setDlg('delete')}>Delete</Button>
            </span>
          </div>

          <section className="card" aria-labelledby="g-m">
            <SectionHeader title="Members" count={members.length} id="g-m" as="h3" actions={<Button variant="secondary" size="xs"><IPlus size={13} />Add member</Button>} />
            {members.length ? members.map((m) => (
              <div key={m.id} className="row">
                <span className="av">{initials(m.name, m.email)}</span>
                <UILink href={`/admin/users/${m.id}`} className="grow trunc" style={{ color: 'var(--text)' }}>{m.name} <span className="mut">{m.email}</span></UILink>
                <Button variant="ghost" onClick={() => toast(`Removed ${m.name}`)}>Remove</Button>
              </div>
            )) : <Empty title="No members">Add people to give them this group's apps.</Empty>}
          </section>

          <section className="card" aria-labelledby="g-a">
            <SectionHeader title="Allowed apps" count={g.apps.length} id="g-a" as="h3" actions={<Button variant="secondary" size="xs"><IPlus size={13} />Allow app</Button>} />
            {g.apps.map((id) => (
              <div key={id} className="row">
                <UILink href={`/admin/apps/${id}`} style={{ flex: 1, fontWeight: 500, color: 'var(--text)' }}>{appById(id).name}</UILink>
                <span className="mono mut trunc" style={{ fontSize: 12, flex: 1 }}>{id}</span>
                <Button variant="ghost" onClick={() => toast(`${appById(id).name} revoked`)}>Revoke</Button>
              </div>
            ))}
            <div className="row foot"><span className="mut">Revoking also stops members' refresh tokens for that app.</span></div>
          </section>
        </div>
      </div>

      {dlg === 'new' && (
        <Dialog title="New group" onClose={() => setDlg(null)}
          footer={<><Button variant="secondary" onClick={() => setDlg(null)}>Cancel</Button><Button onClick={() => { setDlg(null); toast('Group created'); }}>Save</Button></>}>
          <Field label="Name" inputClass="mono" placeholder="ops" hint="Lowercase works best. Apps receive it in the groups claim." />
          <Field label="Description" placeholder="Infrastructure on-call" />
        </Dialog>
      )}
      {dlg === 'delete' && (
        <ConfirmDialog title={`Delete ${g.name}?`} danger confirmLabel="Delete group" onClose={() => setDlg(null)}
          description={`${plural(members.length, 'member')} lose access to ${g.apps.map((a) => appById(a).name).join(', ')} through this group. Can't be undone.`}
          onConfirm={() => toast('Group deleted')} />
      )}
    </AdminShell>
  );
}
