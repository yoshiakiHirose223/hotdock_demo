type RepositorySelectStepProps = {
  title?: string;
};

export function RepositorySelectStep({ title = "RepositorySelectStep" }: RepositorySelectStepProps) {
  return (
    <section className="RepositorySelectStep">
      <h2>{title}</h2>
      <p>This area represents the RepositorySelectStep feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/onboarding-repository-select
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
