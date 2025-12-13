import { ref } from "vue";
import { parse } from "papaparse";

/**
 * Clean parsed CSV row -> standard keys used by UI
 */
function cleanParticipantData(rows) {
  return (rows || [])
    .map((r) => {
      const Nama = (r.Nama || r.name || r.Name || "").toString().trim();
      const Status = (r.Status || r.status || "").toString().trim();
      const live =
        r["Live Session"] ||
        r["LiveSession"] ||
        r.live ||
        r["Live Session "] ||
        "0x";
      const rawProg = (r.Progres || r.progres || r.Progress || "")
        .toString()
        .trim();
      const pct = parseFloat(rawProg.replace(/[^0-9.-]+/g, "")) || 0;
      return {
        Nama,
        Status,
        "Live Session": (live || "0x").toString().trim(),
        Progres: pct, // numeric (for sorting)
        ProgresText: rawProg || `${pct}%`, // original/text form for display
      };
    })
    .filter((p) => p.Nama); // buang baris tanpa nama
}

/**
 * Fetch and parse CSV from public/data/participants.csv
 * Make sure file is at: public/data/participants.csv
 */
export async function fetchParticipants(filePath = "/data/participants.csv") {
  const res = await fetch(filePath);
  if (!res.ok)
    throw new Error(
      `Gagal memuat ${filePath} (pastikan file ada di public/data/)`
    );
  const csvText = await res.text();

  return new Promise((resolve, reject) => {
    parse(csvText, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const cleaned = cleanParticipantData(results.data);
        resolve(cleaned);
      },
      error: (err) => reject(err),
    });
  });
}

const participantsService = {
  participants: ref([]),

  fetchParticipantsFromCSV(filePath) {
    return new Promise((resolve, reject) => {
      fetch(filePath)
        .then((response) => response.text())
        .then((data) => {
          parse(data, {
            header: true,
            complete: (results) => {
              this.participants.value = results.data;
              resolve(this.participants.value);
            },
            error: (error) => {
              reject(error);
            },
          });
        })
        .catch((error) => reject(error));
    });
  },

  fetchParticipantsFromJSON(filePath) {
    return fetch(filePath)
      .then((response) => response.json())
      .then((data) => {
        this.participants.value = data;
        return this.participants.value;
      });
  },

  getParticipants() {
    return this.participants.value;
  },

  filterParticipants(searchTerm) {
    return this.participants.value.filter((participant) => {
      return Object.values(participant).some((value) =>
        value.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  },

  sortParticipantsByProgress() {
    return this.participants.value.sort((a, b) => {
      const progressA = parseInt(a.Progres);
      const progressB = parseInt(b.Progres);
      return progressB - progressA; // Sort from 100% to 0%
    });
  },
};

export default participantsService;
