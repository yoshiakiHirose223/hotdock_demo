type ModalProps = {
  title?: string;
};

export function Modal({ title = "Modal" }: ModalProps) {
  return (
    <section className="Modal">
      <h2>{title}</h2>
      <p>This area represents the Modal feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from refactor/shared-ui-components
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
