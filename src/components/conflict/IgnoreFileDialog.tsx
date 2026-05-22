type IgnoreFileDialogProps = {
  title?: string;
};

export function IgnoreFileDialog({ title = "IgnoreFileDialog" }: IgnoreFileDialogProps) {
  return (
    <section className="IgnoreFileDialog">
      <h2>{title}</h2>
      <p>This area represents the IgnoreFileDialog feature in the Hotdock demo web app.</p>
    </section>
  );
}
