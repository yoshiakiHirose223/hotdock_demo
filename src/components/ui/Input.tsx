type InputProps = {
  title?: string;
};

export function Input({ title = "Input" }: InputProps) {
  return (
    <section className="Input">
      <h2>{title}</h2>
      <p>This area represents the Input feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from refactor/shared-ui-components
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
