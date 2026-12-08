import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Avatar } from '../components/display';
import { UILink } from '../provider';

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

const MenuCtx = createContext<() => void>(() => {});

/** Avatar button that opens a dropdown menu. Closes on outside click, Escape or picking an item. */
export function UserMenu({ initials, name, email, label = 'Account menu', children }: {
  initials: string; name?: ReactNode; email?: ReactNode; label?: string; children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div className="menu" ref={ref}>
      <button type="button" className="avatar-btn" aria-haspopup="menu" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}>
        <Avatar initials={initials} dark />
      </button>
      {open && (
        <div className="menu-pop" role="menu">
          {(name || email) && <div className="who"><b>{name}</b>{email}</div>}
          <MenuCtx.Provider value={() => setOpen(false)}>{children}</MenuCtx.Provider>
        </div>
      )}
    </div>
  );
}

/** Menu entry: a link when `href` is set, otherwise a button. */
export function MenuItem({ href, icon, onClick, children }: { href?: string; icon?: ReactNode; onClick?: () => void; children: ReactNode }) {
  const close = useContext(MenuCtx);
  const handle = () => { close(); onClick?.(); };
  return href
    ? <UILink href={href} role="menuitem" onClick={handle}>{icon}{children}</UILink>
    : <button type="button" role="menuitem" onClick={handle}>{icon}{children}</button>;
}

export const MenuSeparator = () => <div className="sep" />;
