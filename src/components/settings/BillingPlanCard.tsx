type BillingPlanCardProps = {
  title?: string;
};

export function BillingPlanCard({ title = "BillingPlanCard" }: BillingPlanCardProps) {
  return (
    <section className="BillingPlanCard">
      <h2>{title}</h2>
      <p>This area represents the BillingPlanCard feature in the Hotdock demo web app.</p>
    </section>
  );
}
