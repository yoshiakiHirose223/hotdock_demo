type ButtonProps = {
  title?: string;
};

export function Button({ title = "Button" }: ButtonProps) {
  return (
    <section className="Button">
      <h2>{title}</h2>
      <p>This area represents the Button feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from refactor/shared-ui-components
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
