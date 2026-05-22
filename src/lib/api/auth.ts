export async function fetchAuth() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateAuth(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
