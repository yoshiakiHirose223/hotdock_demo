type MobileNavigationProps = {
  title?: string;
};

export function MobileNavigation({ title = "MobileNavigation" }: MobileNavigationProps) {
  return (
    <section className="MobileNavigation">
      <h2>{title}</h2>
      <p>This area represents the MobileNavigation feature in the Hotdock demo web app.</p>
    </section>
  );
}
