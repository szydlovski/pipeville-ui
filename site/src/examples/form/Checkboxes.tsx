import { useState } from 'react';
import { Button, Checkbox } from '@pipeville/ui';

export default function Example() {
  const [stored, setStored] = useState(false);
  return (
    <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Checkbox checked={stored} onChange={(e) => setStored(e.target.checked)}>I've stored these somewhere safe</Checkbox>
      <Checkbox defaultChecked>Remember this device for 30 days</Checkbox>
      <Checkbox disabled>Unavailable option</Checkbox>
      <Button block disabled={!stored}>Done</Button>
    </div>
  );
}
