import { set } from "@vueuse/core";
import { reactive, ref } from "vue";

const board = reactive(
  Array(9)
    .fill(null)
    .map(() =>
      Array(9)
        .fill(null)
        .map(() => ({
          value: null,
          hints: [],
          edges: [],
          mark: null,
          given: false,
          selected: false,
          matching: false,
          error: false,
        })),
    ),
);
const selection = reactive([]);
const currentMode = ref("solution");

localStorage.setItem("board", JSON.stringify(false));

function testBoardIsValid() {
  const anyError = ref(false);

  // Überprüfe alle Zellen
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const cellError = ref(false);
      const value = board[row][col].value;
      if (value === null) continue;
      // Überprüfe Zeile
      for (let c = 0; c < 9; c++) {
        if (c !== col && board[row][c].value === value) {
          cellError.value = true;
          console.log("Fehler in Zeile", row, "Spalte", col);
          board[row][col].error = true;
          board[row][c].error = true;
        }
      }
      // Überprüfe Spalte
      for (let r = 0; r < 9; r++) {
        if (r !== row && board[r][col].value === value) {
          cellError.value = true;
          console.log("Fehler in Spalte", col, "Zeile", row);
          board[row][col].error = true;
          board[r][col].error = true;
        }
      }
      // Überprüfe 3x3-Block
      const blockRow = Math.floor(row / 3) * 3;
      const blockCol = Math.floor(col / 3) * 3;

      for (let r = blockRow; r < blockRow + 3; r++) {
        for (let c = blockCol; c < blockCol + 3; c++) {
          if (r !== row && c !== col && board[r][c].value === value) {
            cellError.value = true;
            console.log("Fehler im Block", "Zeile", r, "Spalte", c);
            board[row][col].error = true;
            board[r][c].error = true;
          }
        }
      }
      if (cellError.value) {
        anyError.value = true;
      } else {
        board[row][col].error = false;
      }
    }
  }
  return anyError;
}

function testBoardIsComplete() {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col].value === null) {
        return false;
      } else if (board[row][col].error) {
        return false;
      }
    }
  }
  alert("Glückwunsch, du hast das Sudoku gelöst!");
  return true;
}

export function useBoardState() {
  const colors = [
    null,
    "cornsilk",
    "wheat",
    "gold",
    "lavender",
    "lightsteelblue",
    "pink",
    "orange",
    "deepskyblue",
    "lightgreen",
    "turquoise",
    "darkseagreen",
    "yellowgreen",
  ];

  function setValue(value) {
    for (const cell of selection) {
      if (board[cell.row][cell.col].value === value) {
        board[cell.row][cell.col].value = null; // Wert in ausgewählten Zellen löschen, wenn derselbe Wert eingegeben wird
      } else {
        board[cell.row][cell.col].value = value; // Wert in ausgewählten Zellen setzen
      }
    }
    if (testBoardIsValid()) {
      testBoardIsComplete();
    }
  }
  function setEdge(value) {
    for (const cell of selection) {
      const index = board[cell.row][cell.col].edges.indexOf(value);
      if (index !== -1) {
        board[cell.row][cell.col].edges.splice(index, 1);
      } else {
        board[cell.row][cell.col].edges.push(value); // Ecken in ausgewählten Zellen setzen
        board[cell.row][cell.col].edges.sort(); // Ecken sortieren
      }
    }
  }
  function setHints(value) {
    for (const cell of selection) {
      const index = board[cell.row][cell.col].hints.indexOf(value);
      if (index !== -1) {
        board[cell.row][cell.col].hints.splice(index, 1);
      } else {
        board[cell.row][cell.col].hints.push(value); // Ecken in ausgewählten Zellen setzen
        board[cell.row][cell.col].hints.sort(); // Ecken sortieren
      }
    }
  }
  function setMark(color) {
    for (const cell of selection) {
      board[cell.row][cell.col].mark = color;
    }
  }
  function setMode(mode) {
    currentMode.value = mode;
  }
  return {
    colors,
    board,
    selection,
    currentMode,
    setValue,
    setEdge,
    setHints,
    setMode,
    setMark,
  };
}
