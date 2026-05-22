export async function fetchBranches() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateBranches(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
