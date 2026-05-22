type SecurityEventBadgeProps = {
  title?: string;
};

export function SecurityEventBadge({ title = "SecurityEventBadge" }: SecurityEventBadgeProps) {
  return (
    <section className="SecurityEventBadge">
      <h2>{title}</h2>
      <p>This area represents the SecurityEventBadge feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/audit-log-timeline
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
