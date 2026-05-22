export async function fetchWebhooks() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateWebhooks(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
