type DefaultBranchLabelProps = {
  title?: string;
};

export function DefaultBranchLabel({ title = "DefaultBranchLabel" }: DefaultBranchLabelProps) {
  return (
    <section className="DefaultBranchLabel">
      <h2>{title}</h2>
      <p>This area represents the DefaultBranchLabel feature in the Hotdock demo web app.</p>
    </section>
  );
}
