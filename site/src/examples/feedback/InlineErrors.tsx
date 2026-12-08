import { InlineError } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <InlineError>That code didn't work. 4 attempts left before you have to sign in again.</InlineError>
    </div>
  );
}
