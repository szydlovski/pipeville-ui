import { Button } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Button block>Continue</Button>
      <Button block variant="secondary">Use another account</Button>
    </div>
  );
}
