type BadgeProps = {
  title?: string;
};

export function Badge({ title = "Badge" }: BadgeProps) {
  return (
    <section className="Badge">
      <h2>{title}</h2>
      <p>This area represents the Badge feature in the Hotdock demo web app.</p>
    </section>
  );
}
