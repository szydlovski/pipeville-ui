export default function Example() {
  return (
    <div style={{ width: 340, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="field">
        <label className="lbl" htmlFor="ev">Event</label>
        <select id="ev" className="in">
          <option>All events</option>
          <option>Sign-ins</option>
          <option>Failed sign-ins</option>
        </select>
      </div>
      <div className="field">
        <label className="lbl" htmlFor="uris">Redirect URIs</label>
        <textarea id="uris" className="in mono" defaultValue={'https://dash.pipeville.net/callback\nhttp://localhost:5173/callback'} />
        <span className="hint">One per line.</span>
      </div>
    </div>
  );
}
