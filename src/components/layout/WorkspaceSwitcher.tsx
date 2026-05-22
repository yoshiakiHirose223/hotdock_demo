type WorkspaceSwitcherProps = {
  title?: string;
};

export function WorkspaceSwitcher({ title = "WorkspaceSwitcher" }: WorkspaceSwitcherProps) {
  return (
    <section className="WorkspaceSwitcher">
      <h2>{title}</h2>
      <p>This area represents the WorkspaceSwitcher feature in the Hotdock demo web app.</p>
    </section>
  );
}
