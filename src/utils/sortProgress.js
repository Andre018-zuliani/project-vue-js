// Utility function to sort participant data based on progress from 100% to 0%
export function sortProgress(participants) {
  return participants.sort((a, b) => {
    const progressA = parseInt(a.Progres.replace("%", ""));
    const progressB = parseInt(b.Progres.replace("%", ""));
    return progressB - progressA; // Sort in descending order
  });
}

export function sortByProgress(dataArray, limit = 63) {
  const parsed = (dataArray || []).map((item) => {
    const pct = parseFloat(String(item.Progres || "").replace("%", "")) || 0;
    return { ...item, __pct: pct };
  });

  parsed.sort((a, b) => b.__pct - a.__pct);

  const ranked = parsed.map((p, i) => ({ ...p, Rank: i + 1 }));

  return ranked.slice(0, limit);
}
