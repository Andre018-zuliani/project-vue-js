<template>
  <div class="search-bar">
    <input
      type="text"
      v-model="searchQuery"
      @input="filterParticipants"
      placeholder="Cari peserta..."
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: "",
    };
  },
  methods: {
    filterParticipants() {
      this.$emit("filter", this.searchQuery);
    },
  },
};
</script>

<style scoped>
.search-bar {
  margin: 20px 0;
}

.search-bar input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}
</style>
