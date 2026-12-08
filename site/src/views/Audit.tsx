import { useState } from 'react';
import { Button, Empty, IDownload, IList, IRefresh } from '@pipeville/ui';
import { AdminShell, PageHead } from './_admin';
import { AUDIT } from './_data';
import { fmtDate, fmtTime } from './_lib';

const COLS = { gridTemplateColumns: '150px minmax(120px, 170px) minmax(170px, 230px) minmax(0, 1fr) 120px' };
const FILTERS = [
  { value: '', label: 'All events' }, { value: 'auth.', label: 'Sign-ins' }, { value: '2fa.', label: 'Two-step verification' },
  { value: 'user.', label: 'User changes' }, { value: 'group.', label: 'Groups' }, { value: 'client.', label: 'Apps' }, { value: 'oidc.', label: 'OIDC' },
];
const isBad = (a: string) => /failure|locked|denied/.test(a);
const isAdmin = (a: string) => /^(user|group|client|access|invite|keys)\./.test(a);
const evClass = (a: string) => (isBad(a) ? 'ev-bad' : isAdmin(a) ? 'ev-adm' : 'ev-ok');

/** Wide event table with filters; on phones the rows stack (see .audit-table in views.css). */
export default function Audit() {
  const [action, setAction] = useState('');
  const items = AUDIT.filter((e) => !action || e.action.startsWith(action));
  return (
    <AdminShell active="/admin/audit">
      <PageHead title="Audit log" description="Every sign-in and admin change, newest first."
        actions={<Button variant="secondary" size="sm"><IDownload size={14} />Export CSV</Button>} />
      <div className="toolbar">
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--muted)' }}>Event
          <select className="in sm" style={{ width: 'auto' }} value={action} onChange={(e) => setAction(e.target.value)}>
            {FILTERS.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
          </select>
        </label>
        <Button variant="ghost" style={{ marginLeft: 'auto', display: 'inline-flex', gap: 6, alignItems: 'center' }}><IRefresh size={14} />Refresh</Button>
      </div>
      <div className="table-wrap">
        <div role="table" aria-label="Audit events" className="audit-table">
          <div role="row" className="tr head" style={{ ...COLS, alignItems: 'baseline' }}>
            <span role="columnheader">Time</span><span role="columnheader">Actor</span><span role="columnheader">Event</span><span role="columnheader">Detail</span><span role="columnheader">IP</span>
          </div>
          {!items.length ? <Empty icon={<IList size={18} />} title="No events">Nothing matches these filters.</Empty> : items.map((e, i) => (
            <div key={i} role="row" className="tr" style={{ ...COLS, alignItems: 'baseline', fontSize: 13, padding: '10px 16px' }}>
              <span role="cell" className="mono" style={{ fontSize: 12, color: 'var(--muted)' }}>{fmtDate(e.at).replace(/ \d{4}$/, '')} {fmtTime(e.at, true)}</span>
              <span role="cell" className="trunc">{e.actor ? e.actor.split('@')[0] : <span className="mut">system</span>}</span>
              <span role="cell"><span className={`ev ${evClass(e.action)}`}>{e.action}</span></span>
              <span role="cell" style={{ color: 'var(--text-2)', overflowWrap: 'anywhere' }}>{e.detail}</span>
              <span role="cell" className="mono trunc" style={{ fontSize: 12, color: 'var(--muted)' }}>{e.ip ?? '—'}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="foot-meta">{items.length} events loaded · that’s everything</p>
    </AdminShell>
  );
}
