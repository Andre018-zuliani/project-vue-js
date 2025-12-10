import jsPDF from "jspdf";

export function exportPDF(participants, filename = "participants.pdf") {
  // Buat PDF sederhana tanpa menampilkan Email dan Whatsapp (privasi)
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 40;
  let y = 60;

  doc.setFontSize(14);
  doc.text("Daftar Peserta (Publik)", margin, 40);

  doc.setFontSize(10);
  const lineHeight = 14;

  // Header
  doc.text("No", margin, y);
  doc.text("Nama", margin + 40, y);
  doc.text("Status", margin + 300, y);
  doc.text("Progres", margin + 420, y);
  y += lineHeight;

  participants.forEach((p, i) => {
    if (y > 800) {
      doc.addPage();
      y = 60;
    } // halaman baru bila perlu
    const idxText = String(p.Rank ?? i + 1);
    doc.text(idxText, margin, y);
    doc.text((p.Nama || "").toString(), margin + 40, y);
    doc.text((p.Status || "").toString(), margin + 300, y);
    doc.text((p.Progres || "").toString(), margin + 420, y);
    y += lineHeight;
  });

  doc.save(filename);
}
