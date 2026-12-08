import { Field } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ width: 340 }}>
      <Field label="Password" type="password" autoComplete="current-password"
        aside={<a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 13 }}>Forgot password?</a>} />
    </div>
  );
}
