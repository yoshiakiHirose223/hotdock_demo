export async function fetchBilling() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateBilling(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
