type LatestWebhookEventListProps = {
  title?: string;
};

export function LatestWebhookEventList({ title = "LatestWebhookEventList" }: LatestWebhookEventListProps) {
  return (
    <section className="LatestWebhookEventList">
      <h2>{title}</h2>
      <p>This area represents the LatestWebhookEventList feature in the Hotdock demo web app.</p>
    </section>
  );
}
