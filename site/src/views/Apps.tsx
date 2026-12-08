import { ButtonLink, IPlus } from '@pipeville/ui';
import { AdminShell, PageHead } from './_admin';
import { APPS, GROUPS } from './_data';
import { appInitials, fmtAgo, hostOf } from './_lib';

/** Registered OIDC clients as a card grid, with the groups allowed to use each. */
export default function Apps() {
  return (
    <AdminShell active="/admin/apps">
      <PageHead title="Apps" description={<>OIDC clients that sign in through <span className="mono" style={{ fontSize: 13, color: 'var(--text)' }}>https://id.pipeville.net</span></>}
        actions={<ButtonLink size="sm" href="/admin/apps/new"><IPlus size={14} />Register app</ButtonLink>} />
      <div className="app-grid">
        {APPS.map((c) => {
          const gs = GROUPS.filter((g) => g.apps.includes(c.clientId));
          return (
            <a key={c.clientId} className="app-card" href="#" onClick={(e) => e.preventDefault()}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="app-ini">{appInitials(c.name)}</span>
                <span className="grow">
                  <span className="trunc" style={{ display: 'block', fontWeight: 600, fontSize: 15 }}>{c.name}</span>
                  <span className="mono trunc" style={{ display: 'block', fontSize: 12, color: 'var(--muted)' }}>{hostOf(c.uri)}</span>
                </span>
                <span className={`dot ${c.enabled ? 'dot-ok' : 'dot-off'}`} style={{ width: 8, height: 8 }} role="img" aria-label={c.enabled ? 'Enabled' : 'Disabled'} />
              </span>
              <span className="chips">{gs.length ? gs.map((g) => <span key={g.id} className="chip">{g.name}</span>) : <span className="mut" style={{ color: 'var(--warn)' }}>No groups allowed yet</span>}</span>
              <span className="foot"><span className="mono trunc">{c.clientId}</span><span className="nowrap">{c.enabled ? `${c.type} · ${fmtAgo(c.createdAt).toLowerCase()}` : 'disabled'}</span></span>
            </a>
          );
        })}
      </div>
    </AdminShell>
  );
}
