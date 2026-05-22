export async function fetchConflicts() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateConflicts(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
