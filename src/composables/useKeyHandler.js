import { onMounted, onUnmounted } from "vue";
import { useBoardState } from "../composables/useBoardState";

const { board, currentMode, selection, setValue, setEdge, setHints } = useBoardState();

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
  } else if (e.key === "Escape") {
    selection.splice(0, selection.length); // Auswahl löschen
    board.forEach((r) =>
      r.forEach((cell) => {
        cell.matching = false; // Alle Zellen als nicht übereinstimmend markieren
        cell.selected = false; // Alle Zellen als nicht ausgewählt markieren
      }),
    );
  }
}

export function useKeyHandler() {
  onMounted(() => {
    window.addEventListener("keydown", handleKeyPress);
  });
  onUnmounted(() => {
    window.removeEventListener("keydown", handleKeyPress);
  });
}
