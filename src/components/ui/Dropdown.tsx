type DropdownProps = {
  title?: string;
};

export function Dropdown({ title = "Dropdown" }: DropdownProps) {
  return (
    <section className="Dropdown">
      <h2>{title}</h2>
      <p>This area represents the Dropdown feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from fix/mobile-sidebar-layout
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
