type SetupProgressStepperProps = {
  title?: string;
};

export function SetupProgressStepper({ title = "SetupProgressStepper" }: SetupProgressStepperProps) {
  return (
    <section className="SetupProgressStepper">
      <h2>{title}</h2>
      <p>This area represents the SetupProgressStepper feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/onboarding-repository-select
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
