export async function fetchGithub() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateGithub(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
