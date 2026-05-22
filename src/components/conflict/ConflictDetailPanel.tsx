type ConflictDetailPanelProps = {
  title?: string;
};

export function ConflictDetailPanel({ title = "ConflictDetailPanel" }: ConflictDetailPanelProps) {
  return (
    <section className="ConflictDetailPanel">
      <h2>{title}</h2>
      <p>This area represents the ConflictDetailPanel feature in the Hotdock demo web app.</p>
    </section>
  );
}
