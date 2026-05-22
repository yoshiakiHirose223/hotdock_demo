type RepositoryEmptyStateProps = {
  title?: string;
};

export function RepositoryEmptyState({ title = "RepositoryEmptyState" }: RepositoryEmptyStateProps) {
  return (
    <section className="RepositoryEmptyState">
      <h2>{title}</h2>
      <p>This area represents the RepositoryEmptyState feature in the Hotdock demo web app.</p>
    </section>
  );
}
