import { ContextPill, Eyebrow, TextDivider, IChart } from '@pipeville/ui';

export default function Example() {
  return (
    <div className="stack" style={{ width: 360, gap: 16 }}>
      <ContextPill><IChart size={12} />Continuing to Analytics</ContextPill>
      <Eyebrow>Other ways to verify</Eyebrow>
      <TextDivider>or use another account</TextDivider>
    </div>
  );
}
