export function exportCSV(participants, filename = "participants-full.csv") {
  if (!Array.isArray(participants)) {
    throw new Error("participants must be an array");
  }

  const headers = ["No", "Nama", "Status", "Progres"];
  const rows = participants.map((p, i) => [
    p.Rank ?? i + 1,
    p.Nama ?? "",
    p.Status ?? "",
    p.Progres ?? "",
  ]);

  const escapeCell = (cell) => `"${String(cell).replace(/"/g, '""')}"`;
  // Tambah BOM untuk kompatibilitas Excel, gunakan CRLF
  const csv =
    "\uFEFF" +
    [headers, ...rows].map((r) => r.map(escapeCell).join(",")).join("\r\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
