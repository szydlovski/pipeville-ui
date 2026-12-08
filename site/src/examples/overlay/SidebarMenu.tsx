import { MenuItem, MenuSeparator, MenuThemeSwitch, SidebarUserMenu, ILogout, IUser } from '@pipeville/ui';

export default function Example() {
  return (
    <div className="side-foot" style={{ width: 224, marginTop: 200, borderTop: 0 }}>
      <SidebarUserMenu initials="ML" name="Maya Lindqvist" meta="maya@pipeville.io">
        <MenuItem href="/docs/menu" icon={<IUser size={15} />}>My account</MenuItem>
        <MenuItem icon={<ILogout size={15} />} onClick={() => {}}>Sign out</MenuItem>
        <MenuSeparator />
        <MenuThemeSwitch />
      </SidebarUserMenu>
    </div>
  );
}
