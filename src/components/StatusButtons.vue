<script setup>
defineProps({
  cells: {
    type: Array,
    required: true,
  },
  selection: {
    type: Array,
    required: true,
  },
});
</script>

<template>
  <div class="status-buttons">
    <button @click="$emit('solution')">Lösen</button>
    <button @click="$emit('edgeHints')">Ecknotiz</button>
    <button @click="$emit('centerHints')">Kandidaten</button>
    <button @click="$emit('highlight')">Markieren</button>
  </div>
</template>

<style scoped>
.status-buttons {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}
.status-buttons button {
  margin-right: 10px;
  padding: 10px 20px;
  font-size: 1em;
  cursor: pointer;
}
</style>
