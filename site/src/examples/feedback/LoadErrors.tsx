import { useState } from 'react';
import { LoadError, SkeletonRows } from '@pipeville/ui';

export default function Example() {
  const [loading, setLoading] = useState(false);
  const retry = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };
  return (
    <div className="card" style={{ width: '100%', maxWidth: 520 }}>
      {loading ? <SkeletonRows rows={2} /> : <LoadError error={new Error('The server took too long to answer.')} onRetry={retry} />}
    </div>
  );
}
