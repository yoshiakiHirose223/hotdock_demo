type DashboardMetricCardProps = {
  title?: string;
};

export function DashboardMetricCard({ title = "DashboardMetricCard" }: DashboardMetricCardProps) {
  return (
    <section className="DashboardMetricCard">
      <h2>{title}</h2>
      <p>This area represents the DashboardMetricCard feature in the Hotdock demo web app.</p>
    </section>
  );
}
