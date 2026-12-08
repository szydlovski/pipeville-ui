import { MenuItem, MenuSeparator, UserMenu, ILogout, IShield, IUser } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', minHeight: 220, alignItems: 'flex-start' }}>
      <UserMenu initials="ML" name="Maya Lindqvist" email="maya@pipeville.net">
        <MenuItem href="/docs/user-menu" icon={<IUser size={15} />}>Account</MenuItem>
        <MenuItem href="/docs/user-menu" icon={<IShield size={15} />}>Admin</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<ILogout size={15} />} onClick={() => {}}>Sign out</MenuItem>
      </UserMenu>
    </div>
  );
}
