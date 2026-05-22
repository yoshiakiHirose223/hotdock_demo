type NotificationProviderCardProps = {
  title?: string;
};

export function NotificationProviderCard({ title = "NotificationProviderCard" }: NotificationProviderCardProps) {
  return (
    <section className="NotificationProviderCard">
      <h2>{title}</h2>
      <p>This area represents the NotificationProviderCard feature in the Hotdock demo web app.</p>
    </section>
  );
}


// Demo update from feature/notification-settings
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
