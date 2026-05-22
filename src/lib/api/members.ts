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


// Demo update from feature/team-member-permissions
// This change creates a meaningful branch/file relationship for Hotdock screenshots.
