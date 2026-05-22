export async function fetchPricing() {
  return {
    items: [],
    total: 0,
  };
}

export async function updatePricing(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
