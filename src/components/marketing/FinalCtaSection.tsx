type FinalCtaSectionProps = {
  title?: string;
};

export function FinalCtaSection({ title = "FinalCtaSection" }: FinalCtaSectionProps) {
  return (
    <section className="FinalCtaSection">
      <h2>{title}</h2>
      <p>This area represents the FinalCtaSection feature in the Hotdock demo web app.</p>
    </section>
  );
}
