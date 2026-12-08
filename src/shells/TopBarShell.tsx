import type { ReactNode } from 'react';
import { Avatar } from '../components/display';
import { Menu } from '../components/Menu';

/** Sticky top bar: brand on the left, anything on the right. */
export function TopBar({ brand, children }: { brand: ReactNode; children?: ReactNode }) {
  return (
    <header className="topbar">
      {brand}
      {children && <div className="topbar-right">{children}</div>}
    </header>
  );
}

/**
 * Page under a top bar (account-style pages). By default the content sits in a centered 760px column;
 * `column={false}` leaves layout to the children (e.g. a centered card flow).
 */
export function TopBarShell({ topBar, column = true, children }: { topBar: ReactNode; column?: boolean; children: ReactNode }) {
  return (
    <div className="acct">
      {topBar}
      <main className={column ? 'acct-main' : undefined}>{children}</main>
    </div>
  );
}

/** Avatar button that opens a dropdown menu (see Menu). */
export function UserMenu({ initials, name, email, label = 'Account menu', children }: {
  initials: string; name?: ReactNode; email?: ReactNode; label?: string; children: ReactNode;
}) {
  return (
    <Menu
      label={label}
      header={(name || email) && <><b>{name}</b>{email}</>}
      trigger={(open) => (
        <button type="button" className="avatar-btn" aria-haspopup="menu" aria-expanded={open} aria-label={label}>
          <Avatar initials={initials} dark />
        </button>
      )}
    >
      {children}
    </Menu>
  );
}
