type OwnerOnlySectionProps = {
  title?: string;
};

export function OwnerOnlySection({ title = "OwnerOnlySection" }: OwnerOnlySectionProps) {
  return (
    <section className="OwnerOnlySection">
      <h2>{title}</h2>
      <p>This area represents the OwnerOnlySection feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/team-member-permissions
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
