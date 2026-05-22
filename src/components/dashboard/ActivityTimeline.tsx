type ActivityTimelineProps = {
  title?: string;
};

export function ActivityTimeline({ title = "ActivityTimeline" }: ActivityTimelineProps) {
  return (
    <section className="ActivityTimeline">
      <h2>{title}</h2>
      <p>This area represents the ActivityTimeline feature in the Hotdock demo web app.</p>
    </section>
  );
}
