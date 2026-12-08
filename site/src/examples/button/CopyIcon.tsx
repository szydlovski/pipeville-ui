import { CopyButton } from '@pipeville/ui';

export default function Example() {
  return (
    <div className="panel" style={{ width: 380 }}>
      <div className="panel-row">
        <span>Client ID</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span className="mono">pipeville-dash</span>
          <CopyButton value="pipeville-dash" iconOnly label="Copy client ID" />
        </span>
      </div>
    </div>
  );
}
