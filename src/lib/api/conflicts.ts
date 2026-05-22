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


// Demo update from feature/conflict-file-tree
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
