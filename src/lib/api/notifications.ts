export async function fetchNotifications() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateNotifications(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}


// Demo update from feature/notification-settings
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
