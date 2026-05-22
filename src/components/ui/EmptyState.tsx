type EmptyStateProps = {
  title?: string;
};

export function EmptyState({ title = "EmptyState" }: EmptyStateProps) {
  return (
    <section className="EmptyState">
      <h2>{title}</h2>
      <p>This area represents the EmptyState feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from refactor/shared-ui-components
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
