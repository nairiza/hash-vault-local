const STORAGE_KEY = "hash_vault_history_v1";

export function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEntry(entry) {
  const history = loadHistory();
  history.unshift({
    ...entry,
    timestamp: new Date().toISOString()
  });
  const trimmed = history.slice(0, 30);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  return trimmed;
}
