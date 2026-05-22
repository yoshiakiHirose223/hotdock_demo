type AppHeaderProps = {
  title?: string;
};

export function AppHeader({ title = "AppHeader" }: AppHeaderProps) {
  return (
    <section className="AppHeader">
      <h2>{title}</h2>
      <p>This area represents the AppHeader feature in the Hotdock demo web app.</p>
    </section>
  );
}
