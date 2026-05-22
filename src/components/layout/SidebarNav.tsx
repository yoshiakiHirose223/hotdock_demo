type SidebarNavProps = {
  title?: string;
};

export function SidebarNav({ title = "SidebarNav" }: SidebarNavProps) {
  return (
    <section className="SidebarNav">
      <h2>{title}</h2>
      <p>This area represents the SidebarNav feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/notification-settings
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
