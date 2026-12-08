import { Eyebrow, OptionButton, IChevronRight, IKey, IMail } from '@pipeville/ui';

export default function Example() {
  return (
    <div className="stack" style={{ width: 360, gap: 8 }}>
      <Eyebrow>Other ways to verify</Eyebrow>
      <OptionButton>
        <IMail size={18} className="muted" />
        <span className="grow">Email me a code <span className="sub">· ma•••@pipeville.io</span></span>
        <IChevronRight size={14} className="faint" />
      </OptionButton>
      <OptionButton>
        <IKey size={18} className="muted" />
        <span className="grow">Use a recovery code</span>
        <IChevronRight size={14} className="faint" />
      </OptionButton>
    </div>
  );
}
