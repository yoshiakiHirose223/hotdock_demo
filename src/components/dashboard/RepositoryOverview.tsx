type RepositoryOverviewProps = {
  title?: string;
};

export function RepositoryOverview({ title = "RepositoryOverview" }: RepositoryOverviewProps) {
  return (
    <section className="RepositoryOverview">
      <h2>{title}</h2>
      <p>This area represents the RepositoryOverview feature in the Hotdock demo web app.</p>
    </section>
  );
}
