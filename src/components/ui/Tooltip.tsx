type TooltipProps = {
  title?: string;
};

export function Tooltip({ title = "Tooltip" }: TooltipProps) {
  return (
    <section className="Tooltip">
      <h2>{title}</h2>
      <p>This area represents the Tooltip feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from refactor/shared-ui-components
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
