type FaqSectionProps = {
  title?: string;
};

export function FaqSection({ title = "FaqSection" }: FaqSectionProps) {
  return (
    <section className="FaqSection">
      <h2>{title}</h2>
      <p>This area represents the FaqSection feature in the Hotdock demo web app.</p>
    </section>
  );
}
