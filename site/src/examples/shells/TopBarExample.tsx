import {
  Brand, Button, Card, Field, MenuItem, MenuSeparator, PageTitle, SectionHeader, ThemeToggle, TopBar, TopBarShell, UserMenu,
  ILogout, IUser,
} from '@pipeville/ui';

export default function Example() {
  const topBar = (
    <TopBar brand={<Brand tag="id" href="/account" />}>
      <span className="mut hide-sm">maya@pipeville.net</span>
      <ThemeToggle />
      <UserMenu initials="ML" name="Maya Lindqvist" email="maya@pipeville.net">
        <MenuItem href="/account" icon={<IUser size={15} />}>Account</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<ILogout size={15} />}>Sign out</MenuItem>
      </UserMenu>
    </TopBar>
  );
  return (
    <TopBarShell topBar={topBar}>
      <PageTitle title="Account" subtitle="Your sign-in for Dashboard and Grafana." />
      <Card as="section">
        <SectionHeader title="Profile" lg actions={<Button size="sm" disabled>Save</Button>} />
        <div className="card-body grid-2">
          <Field label="Name" defaultValue="Maya Lindqvist" inputClass="md" />
          <Field label="Email" value="maya@pipeville.net" readOnly inputClass="md" />
        </div>
      </Card>
    </TopBarShell>
  );
}
