import { ErrorAlert, LoadError, UIProvider } from '@pipeville/ui';

class ApiError extends Error {
  constructor(public code: string) { super(code); }
}

// Map your API's error codes to friendly text once, at the root.
const errorMessage = (e: unknown) =>
  e instanceof ApiError && e.code === 'rate_limited' ? 'Too many attempts. Wait a minute and try again.' : 'Something went wrong.';

export default function Example() {
  const error = new ApiError('rate_limited');
  return (
    <UIProvider errorMessage={errorMessage}>
      <div style={{ width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <ErrorAlert error={error} />
        <div className="card"><LoadError error={error} onRetry={() => {}} /></div>
      </div>
    </UIProvider>
  );
}
