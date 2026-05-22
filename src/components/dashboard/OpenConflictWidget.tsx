type OpenConflictWidgetProps = {
  title?: string;
};

export function OpenConflictWidget({ title = "OpenConflictWidget" }: OpenConflictWidgetProps) {
  return (
    <section className="OpenConflictWidget">
      <h2>{title}</h2>
      <p>This area represents the OpenConflictWidget feature in the Hotdock demo web app.</p>
    </section>
  );
}
