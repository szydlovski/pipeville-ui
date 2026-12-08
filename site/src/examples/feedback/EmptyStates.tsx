import { Button, Empty, IGroups, IPlus } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%' }}>
      <div className="card"><Empty title="No active sessions" /></div>
      <div className="card">
        <Empty icon={<IGroups size={18} />} title="No groups yet"
          action={<Button size="sm"><IPlus size={14} />New group</Button>}>
          Create a group, add people, then allow it to use apps.
        </Empty>
      </div>
    </div>
  );
}
