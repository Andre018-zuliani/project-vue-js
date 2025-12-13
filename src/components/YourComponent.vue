<template>
  <div>
    <!-- ...existing template code... -->
    <button @click="onDownloadCsv">Download CSV</button>
    <button @click="onDownloadPdf">Download PDF</button>

    <div class="total">Total shown: {{ displayedParticipants.length }}</div>

    <table class="data-table">
      <thead>
        <tr>
          <th>No</th>
          <th>Nama</th>
          <th>Status</th>
          <th>Progres</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in displayedParticipants" :key="p.Rank || p.Nama">
          <td>{{ p.Rank }}</td>
          <td>{{ p.Nama }}</td>
          <td>{{ p.Status }}</td>
          <td>{{ p.Progres }}</td>
        </tr>
      </tbody>
    </table>
    <!-- ...existing template code... -->
  </div>
</template>

<script>
import { exportCSV } from "@/plugins/csvExporter.js";
import { exportPDF } from "@/plugins/pdfExporter.js";
import { sortByProgress } from "@/utils/sortProgress.js";

export default {
  data() {
    return {
      // ...existing data properties...
      allParticipants: [], // isi dari loader/CSV
    };
  },
  computed: {
    // gunakan seluruh data yang sudah diurutkan tanpa slice
    displayedParticipants() {
      return sortByProgress(this.allParticipants || []);
    },
  },
  mounted() {
    console.log("loaded participants (raw):", this.allParticipants.length);
    console.log(
      "displayed participants (sorted):",
      this.displayedParticipants.length
    );
  },
  methods: {
    onDownloadCsv() {
      exportCSV(this.displayedParticipants, "participants-full.csv");
    },
    onDownloadPdf() {
      exportPDF(this.displayedParticipants, "participants-full.pdf");
    },
    // ...existing methods...
  },
  // ...existing lifecycle hooks...
};
</script>

<style scoped>
/* ...existing styles... */
</style>
