import { Button } from '@pipeville/ui';

export default function Example() {
  return (
    <>
      <Button variant="secondary" size="sm">Edit</Button>
      <Button variant="secondary" size="sm" className="danger">Disable user</Button>
      <Button variant="ghost" className="danger">Turn off two-step verification</Button>
    </>
  );
}
