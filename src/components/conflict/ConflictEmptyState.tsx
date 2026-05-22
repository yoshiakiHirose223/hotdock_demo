type ConflictEmptyStateProps = {
  title?: string;
};

export function ConflictEmptyState({ title = "ConflictEmptyState" }: ConflictEmptyStateProps) {
  return (
    <section className="ConflictEmptyState">
      <h2>{title}</h2>
      <p>This area represents the ConflictEmptyState feature in the Hotdock demo web app.</p>
    </section>
  );
}
