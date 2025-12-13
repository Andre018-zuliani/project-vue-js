/**
 * Urutkan array peserta berdasarkan field Progres (mis. "100%") dari tertinggi ke terendah.
 * Tidak ada batasan jumlah — semua item dikembalikan dengan properti Rank (1..n).
 */
export function sortByProgress(dataArray) {
  const arr = Array.isArray(dataArray) ? dataArray.slice() : [];

  const parsed = arr.map((item) => {
    const pct = parseFloat(String(item.Progres || "").replace("%", "")) || 0;
    return { ...item, __pct: pct };
  });

  parsed.sort((a, b) => b.__pct - a.__pct);

  const ranked = parsed.map((p, i) => {
    const copy = { ...p };
    delete copy.__pct;
    copy.Rank = i + 1;
    return copy;
  });

  return ranked;
}

/**
 * Alias / helper sederhana jika diperlukan.
 */
export function sortProgress(participants) {
  return sortByProgress(participants);
}
