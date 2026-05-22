export async function fetchBacklog() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateBacklog(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
