import jsPDF from "jspdf";

export function exportPDF(participants, filename = "participants.pdf") {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 40;
  let y = 60;

  // Definisi posisi kolom
  // Menggunakan posisi yang mirip dengan implementasi awal namun dengan variabel yang lebih jelas
  const colNo = margin;
  const colNama = margin + 40;
  const colStatus = margin + 300;
  const colProgres = margin + 420;

  doc.setFontSize(14);
  // Perbarui judul agar lebih deskriptif seperti yang terlihat di dokumen PDF
  doc.text("Daftar Peserta (Publik) - Tanpa Email & Nomor Telepon", margin, 40);

  doc.setFontSize(10);
  const lineHeight = 14;
  y = 70; // Posisikan baris pertama di bawah judul

  // Fungsi untuk menggambar Header di awal halaman
  const drawHeader = () => {
    doc.setFont("helvetica", "bold"); // Gunakan tebal untuk header
    doc.text("No", colNo, y);
    doc.text("Nama", colNama, y);
    doc.text("Status", colStatus, y);
    doc.text("Progres", colProgres, y);
    doc.line(margin, y + 2, doc.internal.pageSize.width - margin, y + 2); // Garis pemisah header
    y += lineHeight + 5; // Jarak setelah header
    doc.setFont("helvetica", "normal"); // Kembalikan ke normal untuk data
  };

  drawHeader();

  // Iterasi data peserta
  participants.forEach((p, i) => {
    // Cek apakah perlu halaman baru
    // Batas 800pt untuk memberikan margin bawah yang cukup
    if (y > 800) {
      doc.addPage();
      y = 60;
      drawHeader(); // Gambar header di halaman baru
    }

    // Menggunakan Rank yang sudah dihitung (jika ada) atau index + 1
    const idxText = String(p.Rank ?? i + 1);

    // Cetak data peserta
    doc.text(idxText, colNo, y);
    doc.text((p.Nama || "").toString(), colNama, y);
    doc.text((p.Status || "").toString(), colStatus, y);
    doc.text((p.Progres || "").toString(), colProgres, y);

    y += lineHeight;
  });

  doc.save(filename);
}
