type BranchHealthChartProps = {
  title?: string;
};

export function BranchHealthChart({ title = "BranchHealthChart" }: BranchHealthChartProps) {
  return (
    <section className="BranchHealthChart">
      <h2>{title}</h2>
      <p>This area represents the BranchHealthChart feature in the Hotdock demo web app.</p>
    </section>
  );
}
