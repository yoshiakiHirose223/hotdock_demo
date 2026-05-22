type ConflictFilterBarProps = {
  title?: string;
};

export function ConflictFilterBar({ title = "ConflictFilterBar" }: ConflictFilterBarProps) {
  return (
    <section className="ConflictFilterBar">
      <h2>{title}</h2>
      <p>This area represents the ConflictFilterBar feature in the Hotdock demo web app.</p>
    </section>
  );
}
