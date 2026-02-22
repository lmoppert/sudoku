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
  <div class="status-buttons cell">
    <div class="box">
      <button
        @click="$emit('setMode', 'solution')"
        class="button is-fullwidth mb-3"
        :class="{ 'is-primary': status === 'solution' }"
      >
        Lösen
      </button>
      <button
        @click="$emit('setMode', 'edge')"
        class="button is-fullwidth mb-3"
        :class="{ 'is-primary': status === 'edge' }"
      >
        Ecknotiz
      </button>
      <button
        @click="$emit('setMode', 'hints')"
        class="button is-fullwidth"
        :class="{ 'is-primary': status === 'hints' }"
      >
        Kandidaten
      </button>
    </div>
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
