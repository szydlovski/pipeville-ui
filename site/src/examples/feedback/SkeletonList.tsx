import { SectionHeader, SkeletonRows } from '@pipeville/ui';

export default function Example() {
  return (
    <div className="card" style={{ width: '100%', maxWidth: 520 }}>
      <SectionHeader title="Members" count="·" />
      <SkeletonRows rows={3} />
    </div>
  );
}
