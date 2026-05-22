export async function fetchMembers() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateMembers(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
