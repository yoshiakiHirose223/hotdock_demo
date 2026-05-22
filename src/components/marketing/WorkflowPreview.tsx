type WorkflowPreviewProps = {
  title?: string;
};

export function WorkflowPreview({ title = "WorkflowPreview" }: WorkflowPreviewProps) {
  return (
    <section className="WorkflowPreview">
      <h2>{title}</h2>
      <p>This area represents the WorkflowPreview feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/landing-pricing-section
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
