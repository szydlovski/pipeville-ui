import { MenuItem, MenuSeparator, MenuThemeSwitch, UserMenu, ILogout, IShield, IUser } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', minHeight: 260, alignItems: 'flex-start' }}>
      <UserMenu initials="ML" name="Maya Lindqvist" email="maya@pipeville.io">
        <MenuItem href="/docs/menu" icon={<IUser size={15} />}>Account</MenuItem>
        <MenuItem href="/docs/menu" icon={<IShield size={15} />}>Admin</MenuItem>
        <MenuItem icon={<ILogout size={15} />} onClick={() => {}}>Sign out</MenuItem>
        <MenuSeparator />
        <MenuThemeSwitch />
      </UserMenu>
    </div>
  );
}
