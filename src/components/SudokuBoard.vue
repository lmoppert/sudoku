<script setup>
import { useKeyHandler } from "../composables/useKeyHandler";
import { useMouseHandler } from "../composables/useMouseHandler";
import { useBoardState } from "../composables/useBoardState";
import { useSampleBoard, useSampleHints } from "../composables/useSampleBoard";
import StatusButtons from "./StatusButtons.vue";
import StatusMessages from "./StatusMessages.vue";

const { board } = useBoardState();
const { toggleSelection, startMultiSelect } = useMouseHandler();
const cellSize = 60; // Größe der Zellen in Pixel

useSampleBoard();
useSampleHints();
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
            :class="{ selected: cell.selected, matching: cell.matching }"
            :row="rowIndex"
            :col="colIndex"
            @click.ctrl="toggleSelection(rowIndex, colIndex)"
            @click.exact="startMultiSelect(rowIndex, colIndex)"
          >
            <div class="edge-hints">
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
.sudoku-cell.selected,
.sudoku-cell.selected .solution {
  background-color: #f6ebc3;
}
.sudoku-cell.matching .solution {
  color: #4ea526;
  border: 8px solid #4ea526;
}
.edge-hints,
.center-hints {
  font-size: v-bind(cellSize / 5 + "px");
}
.solution {
  font-size: v-bind(cellSize / 2 + "px");
}
</style>
