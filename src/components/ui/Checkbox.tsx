type CheckboxProps = {
  title?: string;
};

export function Checkbox({ title = "Checkbox" }: CheckboxProps) {
  return (
    <section className="Checkbox">
      <h2>{title}</h2>
      <p>This area represents the Checkbox feature in the Hotdock demo web app.</p>
    </section>
  );
}
