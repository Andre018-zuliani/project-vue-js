<template>
  <div id="app">
    <h1>Participant Database</h1>
    <ParticipantTable />
  </div>
</template>

<script>
import ParticipantTable from "./components/ParticipantTable.vue";
export default { components: { ParticipantTable } };
</script>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
}
#app {
  padding: 20px;
}
</style>
