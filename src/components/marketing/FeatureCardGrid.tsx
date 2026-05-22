type FeatureCardGridProps = {
  title?: string;
};

export function FeatureCardGrid({ title = "FeatureCardGrid" }: FeatureCardGridProps) {
  return (
    <section className="FeatureCardGrid">
      <h2>{title}</h2>
      <p>This area represents the FeatureCardGrid feature in the Hotdock demo web app.</p>
    </section>
  );
}
