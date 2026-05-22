type TabsProps = {
  title?: string;
};

export function Tabs({ title = "Tabs" }: TabsProps) {
  return (
    <section className="Tabs">
      <h2>{title}</h2>
      <p>This area represents the Tabs feature in the Hotdock demo web app.</p>
    </section>
  );
}
