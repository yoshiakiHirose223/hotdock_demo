type RecentPushListProps = {
  title?: string;
};

export function RecentPushList({ title = "RecentPushList" }: RecentPushListProps) {
  return (
    <section className="RecentPushList">
      <h2>{title}</h2>
      <p>This area represents the RecentPushList feature in the Hotdock demo web app.</p>
    </section>
  );
}
