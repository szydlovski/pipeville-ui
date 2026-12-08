import { useState } from 'react';
import { ButtonLink, Empty, UILink, IChevronRight, IPlus, IUsers, initials } from '@pipeville/ui';
import { AdminShell, PageHead, tfaLabel, UserStatus } from './_admin';
import { GROUPS, INVITES, ME, USERS, groupById } from './_data';
import { fmtAgo, fmtUntil } from './_lib';

type Tab = 'all' | 'nofa' | 'disabled' | 'invited';
const COLS = { gridTemplateColumns: 'minmax(220px, 2.3fr) minmax(140px, 1.7fr) 1.1fr 1fr 1.3fr 32px' };

/** Admin user list: segmented filter, search, a grid table with pills and chips, pending invites inline. */
export default function Users() {
  const [tab, setTab] = useState<Tab>('all');
  const [q, setQ] = useState('');
  const counts = {
    all: USERS.length,
    nofa: USERS.filter((u) => !u.totp && !u.emailCodes && !u.disabled).length,
    disabled: USERS.filter((u) => u.disabled).length,
    invited: INVITES.length,
  };
  const t = q.trim().toLowerCase();
  const rows = USERS.filter((u) => {
    if (tab === 'nofa' && (u.totp || u.emailCodes || u.disabled)) return false;
    if (tab === 'disabled' && !u.disabled) return false;
    return !t || u.name.toLowerCase().includes(t) || u.email.includes(t) || u.groups.some((g) => groupById(g).name.includes(t));
  });
  const showUsers = tab !== 'invited';
  const showInvites = tab === 'invited' || (tab === 'all' && !t);
  const tabs: { key: Tab; label: string; tone?: string }[] = [
    { key: 'all', label: 'All' }, { key: 'nofa', label: '2FA off', tone: 'var(--warn)' }, { key: 'disabled', label: 'Disabled' }, { key: 'invited', label: 'Invited' },
  ];

  return (
    <AdminShell active="/admin/users">
      <PageHead title="Users" description="People who can sign in. App access comes from their groups."
        actions={<ButtonLink size="sm" href="/admin/invites"><IPlus size={14} />Invite user</ButtonLink>} />
      <div className="toolbar">
        <div role="tablist" aria-label="Filter users" className="seg">
          {tabs.map((x) => (
            <button key={x.key} role="tab" type="button" aria-selected={tab === x.key} onClick={() => setTab(x.key)}>
              {x.label} <span className="n" style={x.tone && counts[x.key] ? { color: x.tone } : undefined}>{counts[x.key]}</span>
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">Filter users</span>
          <input className="in sm" type="search" placeholder="Filter by name, email, group" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      <div className="table-wrap">
        <div role="table" aria-label="Users" style={{ minWidth: 860 }}>
          <div role="row" className="tr head" style={COLS}>
            <span role="columnheader">User</span><span role="columnheader">Groups</span><span role="columnheader">2FA</span>
            <span role="columnheader">Last sign-in</span><span role="columnheader">Status</span><span role="columnheader" aria-label="Open" />
          </div>
          {showUsers && rows.map((u) => {
            const tfa = tfaLabel(u);
            return (
              <div key={u.id} role="row" className={`tr${u.disabled ? ' dim' : ''}`} style={COLS}>
                <span role="cell" style={{ minWidth: 0 }}>
                  <UILink className="cell-link" href={`/admin/users/${u.id}`}>
                    <span className="av">{initials(u.name, u.email)}</span>
                    <span style={{ minWidth: 0 }}>
                      <span className="name trunc" style={{ display: 'block', fontWeight: 500 }}>{u.name}{u.id === ME.id && <span className="mut" style={{ fontWeight: 400 }}> · you</span>}</span>
                      <span className="trunc" style={{ display: 'block', fontSize: 13, color: 'var(--muted)' }}>{u.email}</span>
                    </span>
                  </UILink>
                </span>
                <span role="cell" className="chips">{u.groups.length ? u.groups.map((g) => <span key={g} className="chip">{groupById(g).name}</span>) : <span className="mut">—</span>}</span>
                <span role="cell" style={tfa === 'Off' && !u.disabled ? { color: 'var(--warn)', fontWeight: 500 } : undefined}>{tfa}</span>
                <span role="cell" style={{ color: 'var(--muted)' }}>{fmtAgo(u.lastLoginAt, 'Never')}</span>
                <span role="cell"><UserStatus u={u} /></span>
                <span role="cell"><UILink className="icon-btn" aria-label={`Open ${u.name}`} href={`/admin/users/${u.id}`}><IChevronRight size={14} /></UILink></span>
              </div>
            );
          })}
          {showInvites && INVITES.map((i) => (
            <div key={i.id} role="row" className="tr" style={COLS}>
              <span role="cell" style={{ minWidth: 0 }}>
                <span className="cell-link">
                  <span className="av" style={{ background: 'transparent', border: '1px dashed var(--border-hover)', color: 'var(--muted)' }}>{initials(i.name, i.email)}</span>
                  <span style={{ minWidth: 0 }}>
                    <span className="name trunc" style={{ display: 'block', fontWeight: 500 }}>{i.name}</span>
                    <span className="trunc" style={{ display: 'block', fontSize: 13, color: 'var(--muted)' }}>{i.email}</span>
                  </span>
                </span>
              </span>
              <span role="cell" className="chips">{i.groups.map((g) => <span key={g} className="chip">{groupById(g).name}</span>)}</span>
              <span role="cell" className="mut">—</span>
              <span role="cell" className="mut">—</span>
              <span role="cell"><span className="pill pill-warn">Invited · {fmtUntil(i.expiresAt).replace('in ', '')} left</span></span>
              <span role="cell" />
            </div>
          ))}
          {showUsers && !rows.length && (
            <Empty icon={<IUsers size={18} />} title={t ? 'No matches' : 'No users here'}>
              {t ? <>Nothing matches <span className="mono">{q}</span>.</> : tab === 'nofa' ? 'Everyone has two-step verification on.' : null}
            </Empty>
          )}
        </div>
      </div>
      <p className="foot-meta">{USERS.length} users · {GROUPS.length} groups · {INVITES.length} pending invites</p>
    </AdminShell>
  );
}
