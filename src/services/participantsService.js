import { ref } from "vue";
import { parse } from "papaparse";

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

export async function fetchParticipants() {
  // pastikan participants.json ada di: public/data/participants.json
  const res = await fetch("/data/participants.json");
  if (!res.ok) throw new Error("Gagal memuat participants.json");
  const data = await res.json();
  return data;
}

export default participantsService;
