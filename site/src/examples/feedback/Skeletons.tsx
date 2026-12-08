import { Skeleton } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center', width: 360 }}>
      <Skeleton w={48} h={48} style={{ borderRadius: 999, flex: 'none' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <Skeleton w="70%" h={20} />
        <Skeleton w="45%" h={12} />
      </div>
    </div>
  );
}
