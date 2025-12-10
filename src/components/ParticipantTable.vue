<template>
  <div>
    <table>
      <thead>
        <tr>
          <th>Nama</th>
          <th>Status</th>
          <th>Progres</th>
          <th>Live Session</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="participant in sortedParticipants" :key="participant.Nama">
          <td>{{ participant.Nama }}</td>
          <td>{{ participant.Status }}</td>
          <td>{{ participant.Progres }}</td>
          <td>{{ participant['Live Session'] }}</td>
        </tr>
      </tbody>
    </table>
    <button @click="exportToPDF">Download PDF</button>
  </div>
</template>

<script>
import { ref, computed } from 'vue';
import { fetchParticipants } from '../services/participantsService';
import { exportPDF } from '../plugins/pdfExporter';
import { sortByProgress } from '../utils/sortProgress';

export default {
  name: 'ParticipantTable',
  setup() {
    const participants = ref([]);

    const loadParticipants = async () => {
      participants.value = await fetchParticipants();
    };

    const sortedParticipants = computed(() => {
      return sortByProgress(participants.value);
    });

    const exportToPDF = () => {
      const dataToExport = sortedParticipants.value.map(({ Nama, Status, Progres, 'Live Session': liveSession }) => ({
        Nama,
        Status,
        Progres,
        'Live Session': liveSession,
      }));
      exportPDF(dataToExport);
    };

    loadParticipants();

    return {
      sortedParticipants,
      exportToPDF,
    };
  },
};
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  background-color: #4CAF50;
  color: white;
}

button {
  margin-top: 20px;
  padding: 10px 15px;
  background-color: #4CAF50;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}
</style>