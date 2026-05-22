type OnboardingHelpCardProps = {
  title?: string;
};

export function OnboardingHelpCard({ title = "OnboardingHelpCard" }: OnboardingHelpCardProps) {
  return (
    <section className="OnboardingHelpCard">
      <h2>{title}</h2>
      <p>This area represents the OnboardingHelpCard feature in the Hotdock demo web app.</p>
    </section>
  );
}
