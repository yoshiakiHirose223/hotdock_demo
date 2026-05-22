type ConflictSummaryCardProps = {
  title?: string;
};

export function ConflictSummaryCard({ title = "ConflictSummaryCard" }: ConflictSummaryCardProps) {
  return (
    <section className="ConflictSummaryCard">
      <h2>{title}</h2>
      <p>This area represents the ConflictSummaryCard feature in the Hotdock demo web app.</p>
    </section>
  );
}
