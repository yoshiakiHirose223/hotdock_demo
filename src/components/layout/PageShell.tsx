type PageShellProps = {
  title?: string;
};

export function PageShell({ title = "PageShell" }: PageShellProps) {
  return (
    <section className="PageShell">
      <h2>{title}</h2>
      <p>This area represents the PageShell feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from fix/mobile-sidebar-layout
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
