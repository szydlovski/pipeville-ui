import { Field } from '@pipeville/ui';

export default function Example() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, width: '100%' }}>
      <Field label="Medium (md)" inputClass="md" placeholder="38px" />
      <Field label="Small (sm)" inputClass="sm" placeholder="34px" />
      <Field label="Mono" inputClass="mono" defaultValue="pipeville-dash" />
      <Field label="Read only" readOnly value="maya@pipeville.net" hint="Ask an admin to change your email." />
      <Field label="Disabled" disabled value="Not editable" />
    </div>
  );
}
