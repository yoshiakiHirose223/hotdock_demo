type HeroSectionProps = {
  title?: string;
};

export function HeroSection({ title = "HeroSection" }: HeroSectionProps) {
  return (
    <section className="HeroSection">
      <h2>{title}</h2>
      <p>This area represents the HeroSection feature in the Hotdock demo web app.</p>
    </section>
  );
}
