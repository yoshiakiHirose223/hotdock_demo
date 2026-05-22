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
