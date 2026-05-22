type ResolutionStatusBadgeProps = {
  title?: string;
};

export function ResolutionStatusBadge({ title = "ResolutionStatusBadge" }: ResolutionStatusBadgeProps) {
  return (
    <section className="ResolutionStatusBadge">
      <h2>{title}</h2>
      <p>This area represents the ResolutionStatusBadge feature in the Hotdock demo web app.</p>
    </section>
  );
}
