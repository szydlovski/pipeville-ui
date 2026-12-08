import { useState } from 'react';
import { SegmentedControl } from '@pipeville/ui';

export default function Example() {
  const [type, setType] = useState<'confidential' | 'public'>('confidential');
  return (
    <div className="field">
      <span className="lbl" id="ex-ctype">Client type</span>
      <SegmentedControl kind="radio" labelledBy="ex-ctype" className="self-start" value={type} onChange={setType} options={[
        { value: 'confidential', label: <>Confidential <span className="mut">server-side app</span></> },
        { value: 'public', label: <>Public <span className="mut">SPA / native</span></> },
      ]} />
    </div>
  );
}
