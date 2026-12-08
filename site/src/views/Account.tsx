import { useState } from 'react';
import {
  Button, ConfirmDialog, Field, PageTitle, SectionHeader, Switch, useToast,
  IKey, IMail, IPhone,
} from '@pipeville/ui';
import { AccountShell } from './_account';
import { ME, SESSIONS, appsOfUser, groupById } from './_data';
import { fmtAgo, fmtDate, hostOf } from './_lib';

/** The signed-in user's account page: profile, password, two-step verification and sessions. */
export default function Account() {
  const toast = useToast();
  const [name, setName] = useState(ME.name);
  const [emailCodes, setEmailCodes] = useState(ME.emailCodes);
  const [dlg, setDlg] = useState<null | 'email' | 'regen'>(null);
  const [sessions, setSessions] = useState(SESSIONS);
  const apps = appsOfUser(ME);
  const dirty = name.trim() !== ME.name && name.trim().length > 0;

  return (
    <AccountShell>
      <PageTitle title="Account" subtitle={`Your sign-in for ${apps.slice(0, 3).map((a) => a.name).join(', ')} and ${apps.length - 3} more.`} />

      <section className="card" aria-labelledby="a-prof">
        <SectionHeader title="Profile" id="a-prof" lg actions={<Button size="sm" disabled={!dirty} onClick={() => toast('Profile saved')}>Save</Button>} />
        <form className="card-body grid-2" onSubmit={(e) => e.preventDefault()}>
          <Field label="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} inputClass="md" />
          <Field label="Email" value={ME.email} readOnly inputClass="md" hint="Ask an admin to change your email." />
        </form>
        <div className="row lg" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <span className="mut">Groups</span>
          <span className="chips">{ME.groups.map((g) => <span key={g} className="chip">{groupById(g).name}</span>)}</span>
        </div>
        <div className="row lg" style={{ justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          <span className="mut">Apps</span>
          <span style={{ display: 'flex', gap: '4px 14px', flexWrap: 'wrap', justifyContent: 'flex-end', fontSize: 13 }}>
            {apps.map((a) => <a key={a.clientId} href={a.uri} target="_blank" rel="noreferrer">{a.name} <span className="mono faint" style={{ fontSize: 12 }}>{hostOf(a.uri)}</span></a>)}
          </span>
        </div>
      </section>

      <section className="card" aria-labelledby="a-pw">
        <SectionHeader title="Password" id="a-pw" lg actions={<span className="mut">Changed 23 days ago</span>} />
        <form onSubmit={(e) => { e.preventDefault(); toast('Password changed. Other sessions were signed out.'); }}>
          <div className="card-body grid-3">
            <Field label="Current" type="password" autoComplete="current-password" inputClass="md" />
            <Field label="New" type="password" autoComplete="new-password" inputClass="md" />
            <Field label="Confirm" type="password" autoComplete="new-password" inputClass="md" />
          </div>
          <div className="row lg" style={{ justifyContent: 'space-between' }}>
            <span className="mut">Changing it signs out your other sessions.</span>
            <Button type="submit" variant="secondary" size="sm">Change password</Button>
          </div>
        </form>
      </section>

      <section className="card" aria-labelledby="a-2fa">
        <SectionHeader title="Two-step verification" id="a-2fa" lg actions={<span className="status-on"><span className="dot dot-ok" />On</span>} />
        <div className="row lg">
          <span className="row-icon"><IPhone size={16} /></span>
          <div className="grow"><div style={{ fontWeight: 500 }}>Authenticator app</div><div className="mut">Codes from 1Password, Bitwarden, Aegis or similar</div></div>
          <Button variant="secondary" size="sm">Remove</Button>
        </div>
        <div className="row lg">
          <span className="row-icon"><IMail size={16} /></span>
          <div className="grow"><div style={{ fontWeight: 500 }}>Email codes</div><div className="mut">Fallback when your phone isn't handy</div></div>
          <Switch label="Email codes" checked={emailCodes} onChange={(v) => (v ? setEmailCodes(true) : setDlg('email'))} />
        </div>
        <div className="row lg">
          <span className="row-icon"><IKey size={16} /></span>
          <div className="grow">
            <div style={{ fontWeight: 500 }}>Recovery codes</div>
            <div className="mut"><span className="mono" style={{ fontSize: 12, color: 'var(--warn)' }}>2 of 10</span> unused</div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setDlg('regen')}>Regenerate</Button>
        </div>
        <div className="row lg foot" style={{ justifyContent: 'flex-end', borderRadius: '0 0 14px 14px' }}>
          <Button variant="ghost" className="danger">Turn off two-step verification</Button>
        </div>
      </section>

      <section className="card" aria-labelledby="a-ses">
        <SectionHeader title="Active sessions" id="a-ses" lg
          actions={<Button variant="secondary" size="sm" disabled={sessions.length < 2} onClick={() => { setSessions((s) => s.filter((x) => x.current)); toast('Signed out 2 other sessions'); }}>Sign out all others</Button>} />
        {sessions.map((x) => (
          <div key={x.id} className="row lg">
            <div className="grow">
              <div style={{ fontWeight: 500 }}>{x.agent}{x.current && <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--accent)', marginLeft: 8 }}>This device</span>}</div>
              <div className="mut">
                <span className="mono" style={{ fontSize: 12 }}>{x.ip}</span> · {x.current ? 'active now' : `active ${fmtAgo(x.lastSeenAt).toLowerCase()}`} · signed in {fmtDate(x.createdAt)}
                {x.mfa && <> · <span className="mono" style={{ fontSize: 12 }}>2fa</span></>}
              </div>
            </div>
            {!x.current && <Button variant="secondary" size="sm" onClick={() => { setSessions((s) => s.filter((y) => y.id !== x.id)); toast('Session signed out'); }}>Sign out</Button>}
          </div>
        ))}
      </section>

      {dlg === 'email' && (
        <ConfirmDialog title="Turn off email codes?" danger confirmLabel="Turn off" password onClose={() => setDlg(null)}
          description="You will verify with your authenticator app only."
          onConfirm={async () => { await new Promise((r) => setTimeout(r, 500)); setEmailCodes(false); toast('Email codes turned off'); }} />
      )}
      {dlg === 'regen' && (
        <ConfirmDialog title="Generate new recovery codes?" confirmLabel="Generate" password onClose={() => setDlg(null)}
          description="Your current codes stop working right away."
          onConfirm={async (pw) => { await new Promise((r) => setTimeout(r, 500)); if (pw !== 'porcelain') throw new Error('Wrong password. (Hint: porcelain)'); toast('New codes generated'); }} />
      )}
    </AccountShell>
  );
}
