import { Avatar, Panel, PanelRow } from '@pipeville/ui';

export default function Example() {
  return (
    <div className="stack" style={{ width: 360, gap: 16 }}>
      <Panel>
        <PanelRow label="App"><span className="medium">Grafana</span></PanelRow>
        <PanelRow label="Signed in as"><span className="trunc">priya@pipeville.io</span></PanelRow>
      </Panel>
      <Panel row>
        <Avatar initials="PS" dark />
        <div className="min-0">
          <div className="medium text-base trunc">Priya Shah</div>
          <div className="mut trunc">priya@pipeville.io</div>
        </div>
      </Panel>
    </div>
  );
}
