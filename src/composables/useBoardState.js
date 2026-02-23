import { reactive, ref } from "vue";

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
          matching: false,
          hints: [],
          edges: [],
        })),
    ),
);
const selection = reactive([]);
const currentMode = ref("solution");

export function useBoardState() {
  function setValue(value) {
    for (const cell of selection) {
      if (board[cell.row][cell.col].value === value) {
        board[cell.row][cell.col].value = null; // Wert in ausgewählten Zellen löschen, wenn derselbe Wert eingegeben wird
      } else {
        board[cell.row][cell.col].value = value; // Wert in ausgewählten Zellen setzen
      }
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
  function setMode(mode) {
    currentMode.value = mode;
  }
  return {
    board,
    selection,
    currentMode,
    setValue,
    setEdge,
    setHints,
    setMode,
  };
}
