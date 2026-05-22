type AccountMenuProps = {
  title?: string;
};

export function AccountMenu({ title = "AccountMenu" }: AccountMenuProps) {
  return (
    <section className="AccountMenu">
      <h2>{title}</h2>
      <p>This area represents the AccountMenu feature in the Hotdock demo web app.</p>
    </section>
  );
}
