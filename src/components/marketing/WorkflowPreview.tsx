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
