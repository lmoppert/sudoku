<script setup>
defineProps({
  cells: {
    type: Array,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
});
</script>

<template>
  <div class="status-buttons">
    <button @click="$emit('setMode', 'solution')" :class="{ active: status === 'solution' }">
      Lösen
    </button>
    <button @click="$emit('setMode', 'edge')" :class="{ active: status === 'edge' }">
      Ecknotiz
    </button>
    <button @click="$emit('setMode', 'center')" :class="{ active: status === 'center' }">
      Kandidaten
    </button>
    <button @click="$emit('setMode', 'highlight')" :class="{ active: status === 'highlight' }">
      Markieren
    </button>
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
.status-buttons .active {
  background-color: #aaa;
  border-radius: 5px;
  border: 1px solid #444;
}
</style>
