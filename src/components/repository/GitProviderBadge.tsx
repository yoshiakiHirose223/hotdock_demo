type GitProviderBadgeProps = {
  title?: string;
};

export function GitProviderBadge({ title = "GitProviderBadge" }: GitProviderBadgeProps) {
  return (
    <section className="GitProviderBadge">
      <h2>{title}</h2>
      <p>This area represents the GitProviderBadge feature in the Hotdock demo web app.</p>
    </section>
  );
}
