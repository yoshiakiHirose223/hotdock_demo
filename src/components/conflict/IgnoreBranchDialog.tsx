type IgnoreBranchDialogProps = {
  title?: string;
};

export function IgnoreBranchDialog({ title = "IgnoreBranchDialog" }: IgnoreBranchDialogProps) {
  return (
    <section className="IgnoreBranchDialog">
      <h2>{title}</h2>
      <p>This area represents the IgnoreBranchDialog feature in the Hotdock demo web app.</p>
    </section>
  );
}
