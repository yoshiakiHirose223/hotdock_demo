type ConflictFileTreeProps = {
  title?: string;
};

export function ConflictFileTree({ title = "ConflictFileTree" }: ConflictFileTreeProps) {
  return (
    <section className="ConflictFileTree">
      <h2>{title}</h2>
      <p>This area represents the ConflictFileTree feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/conflict-file-tree
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
