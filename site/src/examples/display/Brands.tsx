import { Brand } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}>
      <Brand />
      <Brand tag="id" />
      <Brand tag="dash" small caret={false} />
      <Brand tag="ui" href="/" />
    </div>
  );
}
