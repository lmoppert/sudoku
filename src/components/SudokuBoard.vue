<script setup>
import { ref, reactive } from "vue";
import { useSampleBoard, useSampleHints } from "../composables/useSampleBoard";
import useKeyHandler from "../composables/useKeyHandler";
import StatusButtons from "./StatusButtons.vue";

const cellSize = 60; // Größe der Zellen in Pixel
const board = reactive(
  Array(9)
    .fill(null)
    .map(() =>
      Array(9)
        .fill(null)
        .map(() => ({
          value: null,
          given: false,
          selected: false,
          hints: [],
          edges: [],
          marked: 0,
        })),
    ),
);
const selection = reactive([]);
const currentMode = ref("solution");

useSampleBoard(board);
useSampleHints(board);
useKeyHandler(board, selection, currentMode);

function toggleSelection(row, col) {
  if (board[row][col].given) return; // Verhindere die Auswahl von vorgegebenen Zellen
  const index = selection.findIndex((cell) => cell.row === row && cell.col === col);
  if (index === -1) {
    selection.push({ row, col });
    board[row][col].selected = true;
  } else {
    selection.splice(index, 1);
    board[row][col].selected = false;
  }
}
function startMultiSelect(row, col) {
  if (board[row][col].given) return; // Verhindere die Wahl von vorgegebenen Zellen
  // Die bestehende Auswahl löschen
  for (const cell of selection) {
    board[cell.row][cell.col].selected = false;
  }
  selection.splice(0, selection.length);
  toggleSelection(row, col); // Erste Zelle auswählen
}
</script>

<template>
  <div class="grid is-col-min-8 is-gap-2">
    <div class="is-col-min-1">
      <StatusButtons :cells="board" :status="currentMode" @setMode="currentMode = $event" />
    </div>
    <div class="cell is-col-start-2 is-col-span-3">
      <div class="sudoku-board">
        <template v-for="(row, rowIndex) in board" :key="rowIndex">
          <div
            v-for="(cell, colIndex) in row"
            :key="colIndex"
            class="sudoku-cell"
            :class="{ selected: cell.selected }"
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
    <div class="cell">
      <div class="box">
        <span class="subtitle">Modus: {{ currentMode }}</span>
      </div>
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
.edge-hints,
.center-hints {
  font-size: v-bind(cellSize / 5 + "px");
}
.solution {
  font-size: v-bind(cellSize / 2 + "px");
}
</style>
