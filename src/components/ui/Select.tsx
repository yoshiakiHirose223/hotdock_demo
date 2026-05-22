type SelectProps = {
  title?: string;
};

export function Select({ title = "Select" }: SelectProps) {
  return (
    <section className="Select">
      <h2>{title}</h2>
      <p>This area represents the Select feature in the Hotdock demo web app.</p>
    </section>
  );
}
