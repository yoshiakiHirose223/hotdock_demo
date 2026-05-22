export async function fetchRepositories() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateRepositories(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
