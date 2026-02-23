<script setup>
import { useBoardState } from "../composables/useBoardState";
const { currentMode, setMode } = useBoardState();
</script>

<template>
  <div class="status-buttons cell">
    <div class="box">
      <button
        @click="setMode('solution')"
        class="button is-fullwidth mb-3"
        :class="{ 'is-primary': currentMode === 'solution' }"
      >
        Lösung
      </button>
      <button
        @click="setMode('edge')"
        class="button is-fullwidth mb-3"
        :class="{ 'is-primary': currentMode === 'edge' }"
      >
        Eck-Notizen
      </button>
      <button
        @click="setMode('hints')"
        class="button is-fullwidth"
        :class="{ 'is-primary': currentMode === 'hints' }"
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
