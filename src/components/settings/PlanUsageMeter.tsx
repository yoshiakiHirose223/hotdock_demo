type PlanUsageMeterProps = {
  title?: string;
};

export function PlanUsageMeter({ title = "PlanUsageMeter" }: PlanUsageMeterProps) {
  return (
    <section className="PlanUsageMeter">
      <h2>{title}</h2>
      <p>This area represents the PlanUsageMeter feature in the Hotdock demo web app.</p>
    </section>
  );
}
