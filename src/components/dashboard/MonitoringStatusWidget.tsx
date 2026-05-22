type MonitoringStatusWidgetProps = {
  title?: string;
};

export function MonitoringStatusWidget({ title = "MonitoringStatusWidget" }: MonitoringStatusWidgetProps) {
  return (
    <section className="MonitoringStatusWidget">
      <h2>{title}</h2>
      <p>This area represents the MonitoringStatusWidget feature in the Hotdock demo web app.</p>
    </section>
  );
}
