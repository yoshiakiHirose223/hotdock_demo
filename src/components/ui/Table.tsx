type TableProps = {
  title?: string;
};

export function Table({ title = "Table" }: TableProps) {
  return (
    <section className="Table">
      <h2>{title}</h2>
      <p>This area represents the Table feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/billing-plan-management
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
