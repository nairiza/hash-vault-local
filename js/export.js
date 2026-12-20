export function exportHistoryAsJson(history) {
  const payload = {
    app: "Hash Vault Local",
    algorithm: "SHA-256",
    exportedAt: new Date().toISOString(),
    totalEntries: history.length,
    entries: history
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `hash-vault-audit-${Date.now()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}
