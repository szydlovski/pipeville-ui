import type { ComponentProps, ReactNode } from 'react';
import {
  Brand, NavItem, NavLabel, PageHeader, Pill, SidebarShell, SidebarUser, ThemeToggle, initials,
  IApps, IGroups, IList, ILogout, ISend, IUser, IUsers,
} from '@pipeville/ui';
import { APPS, GROUPS, INVITES, ME, USERS, type User } from './_data';

const NAV = [
  { href: '/admin/users', label: 'Users', icon: <IUsers size={16} />, n: USERS.length },
  { href: '/admin/groups', label: 'Groups', icon: <IGroups size={16} />, n: GROUPS.length },
  { href: '/admin/apps', label: 'Apps', icon: <IApps size={16} />, n: APPS.length },
  { href: '/admin/invites', label: 'Invites', icon: <ISend size={16} />, n: INVITES.length },
  { href: '/admin/audit', label: 'Audit log', icon: <IList size={16} /> },
];

/** The Pipeville ID admin area: sidebar navigation with counts, the signed-in admin at the bottom. */
export function AdminShell({ active, children }: { active: string; children: ReactNode }) {
  return (
    <SidebarShell
      label="Admin"
      brand={<Brand tag="id" small href="/admin/users" caret={false} />}
      nav={
        <>
          {NAV.map((i) => <NavItem key={i.href} href={i.href} icon={i.icon} count={i.n} active={active === i.href}>{i.label}</NavItem>)}
          <NavLabel>You</NavLabel>
          <NavItem href="/account" icon={<IUser size={16} />}>My account</NavItem>
          <NavItem icon={<ILogout size={16} />} onClick={() => {}}>Sign out</NavItem>
        </>
      }
      footer={<SidebarUser initials={initials(ME.name)} name={ME.name} meta="admin · v0.1.0" actions={<ThemeToggle compact />} />}
      onSearch={() => {}}
    >
      {children}
    </SidebarShell>
  );
}

export const PageHead = (props: ComponentProps<typeof PageHeader>) => <PageHeader {...props} />;

export function tfaLabel(u: User) {
  if (u.totp) return 'Authenticator';
  if (u.emailCodes) return 'Email code';
  return 'Off';
}

export function UserStatus({ u, showAdmin = true }: { u: User; showAdmin?: boolean }) {
  if (u.disabled) return <Pill tone="off">Disabled</Pill>;
  if (u.locked) return <Pill tone="bad">Locked</Pill>;
  if (!u.hasPassword) return <Pill tone="warn">Reset pending</Pill>;
  if (u.isAdmin && showAdmin) return <Pill tone="admin">Admin</Pill>;
  return <Pill tone="ok">Active</Pill>;
}
