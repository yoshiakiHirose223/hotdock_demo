type WorkspaceDangerZoneProps = {
  title?: string;
};

export function WorkspaceDangerZone({ title = "WorkspaceDangerZone" }: WorkspaceDangerZoneProps) {
  return (
    <section className="WorkspaceDangerZone">
      <h2>{title}</h2>
      <p>This area represents the WorkspaceDangerZone feature in the Hotdock demo web app.</p>
    </section>
  );
}
