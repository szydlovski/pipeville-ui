import { AuthCard, Brand, Button, CardHeader, CenteredShell, Field } from '@pipeville/ui';

export default function Example() {
  return (
    <CenteredShell brand={<Brand tag="id" />} footer={<>id.pipeville.net · v0.1.0</>}>
      <AuthCard>
        <CardHeader title="Forgot your password?" subtitle="Enter your email and we'll send you a link to set a new one." />
        <form onSubmit={(e) => e.preventDefault()}>
          <Field label="Email" type="email" autoComplete="username" />
          <Button type="submit" block>Send reset link</Button>
        </form>
        <p className="auth-note"><a href="#" onClick={(e) => e.preventDefault()}>Back to sign in</a></p>
      </AuthCard>
    </CenteredShell>
  );
}
