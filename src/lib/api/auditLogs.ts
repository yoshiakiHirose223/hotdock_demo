export async function fetchAuditLogs() {
  return {
    items: [],
    total: 0,
  };
}

export async function updateAuditLogs(payload: unknown) {
  return {
    ok: true,
    payload,
  };
}
