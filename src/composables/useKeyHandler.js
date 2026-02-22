import { onMounted, onUnmounted } from "vue";

export default (board, selection, currentMode) => {
  onMounted(() => {
    window.addEventListener("keydown", handleKeyPress);
  });
  onUnmounted(() => {
    window.removeEventListener("keydown", handleKeyPress);
  });

  function setValue(value) {
    for (const cell of selection) {
      board[cell.row][cell.col].value = value; // Wert in ausgewählten Zellen setzen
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

  function handleKeyPress(e) {
    if (selection.length === 0) return; // Keine Zellen ausgewählt
    if (/^[1-9]$/.test(e.key)) {
      if (currentMode.value === "solution") {
        setValue(e.key); // Wert in ausgewählten Zellen setzen
      } else if (currentMode.value === "edge") {
        setEdge(e.key); // Ecken in ausgewählten Zellen setzen
      } else if (currentMode.value === "hints") {
        setHints(e.key); // Kandidaten in ausgewählten Zellen setzen
      }
    } else if (e.key === "Delete" || e.key === "Backspace") {
      for (const cell of selection) {
        if (board[cell.row][cell.col].value === null) {
          board[cell.row][cell.col].edges = []; // Ecken in ausgewählten Zellen löschen
          board[cell.row][cell.col].hints = []; // Kandidaten in ausgewählten Zellen löschen
        } else {
          board[cell.row][cell.col].value = null; // Wert in ausgewählten Zellen löschen
        }
      }
    }
  }
};
