<script setup>
import { reactive } from "vue";
const cellSize = 60; // Größe der Zellen in Pixel
const cells = reactive(
  Array(9)
    .fill(null)
    .map(() =>
      Array(9)
        .fill(null)
        .map(() => ({
          value: null,
          given: false,
          hints: null,
          edges: [],
        })),
    ),
);

function setCell(row, col, value) {
  cells[row][col].value = value;
  cells[row][col].given = true;
}

setCell(0, 1, 4);
setCell(0, 6, 2);
setCell(0, 8, 6);
setCell(1, 0, 3);
setCell(1, 5, 8);
setCell(1, 6, 9);
setCell(2, 4, 1);
setCell(3, 0, 5);
setCell(3, 5, 1);
setCell(3, 7, 4);
setCell(4, 0, 9);
setCell(4, 6, 3);
setCell(5, 2, 4);
setCell(5, 4, 8);
setCell(5, 8, 7);
setCell(6, 2, 1);
setCell(6, 3, 7);
setCell(6, 7, 6);
setCell(7, 0, 7);
setCell(8, 1, 2);
setCell(8, 4, 4);
setCell(8, 7, 8);
</script>

<template>
  <div class="sudoku-board">
    <template v-for="(row, rowIndex) in cells" :key="rowIndex">
      <div
        v-for="(cell, colIndex) in row"
        :key="colIndex"
        class="sudoku-cell"
        :row="rowIndex"
        :col="colIndex"
      >
        <div class="edge-hints">
          <div class="top-left">{{ cell.edges[0] }}</div>
          <div class="top-right">{{ cell.edges[1] }}</div>
          <div class="bottom-left">{{ cell.edges[2] }}</div>
          <div class="bottom-right">{{ cell.edges[3] }}</div>
        </div>
        <div class="center-hints">{{ cell.hints }}</div>
        <div class="solution" :class="{ given: cell.given }">{{ cell.value }}</div>
      </div>
    </template>
  </div>
</template>

<style scoped>
@import url("../assets/sudoku.css");

.sudoku-cell {
  width: v-bind(cellSize + "px");
  height: v-bind(cellSize + "px");
}
.edge-hints,
.center-hints {
  font-size: v-bind(cellSize / 5 + "px");
}
.solution {
  font-size: v-bind(cellSize / 2 + "px");
}
</style>
