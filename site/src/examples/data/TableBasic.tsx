import { Chip, ChipList, Pill, Table, TableCell, TableHead, TableRow } from '@pipeville/ui';

const ROWS = [
  { name: 'Maya Lindqvist', email: 'maya@pipeville.io', groups: ['admins'], status: <Pill tone="admin">Admin</Pill> },
  { name: 'Tomasz Wrona', email: 'tomasz@pipeville.io', groups: ['ops', 'editors'], status: <Pill tone="ok">Active</Pill> },
  { name: 'Leo Martin', email: 'leo@pipeville.io', groups: [], status: <Pill tone="off">Disabled</Pill>, dim: true },
];

export default function Example() {
  return (
    <div style={{ width: '100%' }}>
      <Table label="Users" columns="minmax(200px, 2fr) minmax(120px, 1.4fr) 1fr" minWidth={520}>
        <TableHead columns={['User', 'Groups', 'Status']} />
        {ROWS.map((r) => (
          <TableRow key={r.email} dim={r.dim}>
            <TableCell className="min-0">
              <span className="block medium trunc">{r.name}</span>
              <span className="block text-sm muted trunc">{r.email}</span>
            </TableCell>
            <ChipList role="cell" empty="—">{r.groups.map((g) => <Chip key={g}>{g}</Chip>)}</ChipList>
            <TableCell>{r.status}</TableCell>
          </TableRow>
        ))}
      </Table>
    </div>
  );
}
