import { IAlert, IBan, IChart, ICheck, IPhone } from '@pipeville/ui';

export default function Example() {
  return (
    <>
      <span className="status-on"><span className="dot dot-ok" />On</span>
      <span className="status-off"><span className="dot dot-off" />Off</span>
      <span className="row-icon"><IPhone size={16} /></span>
      <span className="round-icon"><IChart size={20} /></span>
      <span className="round-icon ok"><ICheck size={20} /></span>
      <span className="square-icon bad"><IBan size={20} /></span>
      <span className="square-icon warn"><IAlert size={20} /></span>
      <span className="context-pill"><IChart size={12} />Continuing to Analytics</span>
      <span className="eyebrow">Other ways to verify</span>
    </>
  );
}
