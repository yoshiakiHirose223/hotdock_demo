export async function fetchWorkspaces() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateWorkspaces(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
