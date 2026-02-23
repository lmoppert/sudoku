<script setup>
import { useKeyHandler } from "../composables/useKeyHandler";
import { useMouseHandler } from "../composables/useMouseHandler";
import { useBoardState } from "../composables/useBoardState";
import { useExtremeBoard, useSampleBoard, useSampleHints } from "../composables/useSampleBoard";
import StatusButtons from "./StatusButtons.vue";
import StatusMessages from "./StatusMessages.vue";

const { board } = useBoardState();
const { toggleSelection, startMultiSelect } = useMouseHandler();
const cellSize = 60; // Größe der Zellen in Pixel

useKeyHandler();
</script>

<template>
  <div class="grid is-col-min-8 is-gap-2">
    <div class="status-buttons cell">
      <StatusButtons />
    </div>
    <div class="cell is-col-start-2 is-col-span-3">
      <div class="sudoku-board">
        <template v-for="(row, rowIndex) in board" :key="rowIndex">
          <div
            v-for="(cell, colIndex) in row"
            :key="colIndex"
            class="sudoku-cell"
            :class="{ selected: cell.selected, matching: cell.matching, error: cell.error }"
            :row="rowIndex"
            :col="colIndex"
            @click.ctrl="toggleSelection(rowIndex, colIndex)"
            @click.exact="startMultiSelect(rowIndex, colIndex)"
          >
            <div class="edge-hints" :style="{ backgroundColor: cell.mark || 'transparent' }">
              <div class="top-left">{{ cell.edges[0] }}</div>
              <div class="top-right">{{ cell.edges[1] }}</div>
              <div class="bottom-left">{{ cell.edges[2] }}</div>
              <div class="bottom-right">{{ cell.edges[3] }}</div>
            </div>
            <div class="center-hints">{{ cell.hints.join("") }}</div>
            <div class="solution" :class="{ given: cell.given }">{{ cell.value }}</div>
          </div>
        </template>
      </div>
      <div class="has-text-centered mt-3">
        <button class="button mr-2" @click="useSampleBoard">Beispiel 1</button>
        <button class="button mr-2" @click="useSampleHints">Hinweise zu 1</button>
        <button class="button" @click="useExtremeBoard">Extremes Beispiel</button>
      </div>
    </div>
    <div class="status-messages cell">
      <StatusMessages />
    </div>
  </div>
</template>

<style scoped>
@import url("../assets/sudoku.css");

.sudoku-cell {
  width: v-bind(cellSize + "px");
  height: v-bind(cellSize + "px");
}
.sudoku-cell.selected {
  border: 3px solid #5af;
}
.sudoku-cell:nth-child(n + 19):nth-child(-n + 27).selected,
.sudoku-cell:nth-child(n + 46):nth-child(-n + 54).selected {
  border-bottom: 3px solid #5af;
}
.sudoku-cell.matching .solution {
  color: #4ea526;
  border: 8px solid #4ea526;
}
.sudoku-cell.error .solution {
  color: orangered;
  border: 3px solid orangered;
}
.edge-hints,
.center-hints {
  font-size: v-bind(cellSize / 5 + "px");
}
.solution {
  font-size: v-bind(cellSize / 2 + "px");
}
</style>
