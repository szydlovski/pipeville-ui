import { Menu, MenuItem, MenuSeparator, IconButton, ICopy, IEdit, IMore, IX } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%', minHeight: 200, alignItems: 'flex-start' }}>
      <Menu label="Row actions" trigger={(open) => (
        <IconButton label="Row actions" aria-haspopup="menu" aria-expanded={open}><IMore size={16} /></IconButton>
      )}>
        <MenuItem icon={<IEdit size={15} />} onClick={() => {}}>Edit</MenuItem>
        <MenuItem icon={<ICopy size={15} />} onClick={() => {}}>Duplicate</MenuItem>
        <MenuSeparator />
        <MenuItem icon={<IX size={15} />} onClick={() => {}}>Remove</MenuItem>
      </Menu>
    </div>
  );
}
