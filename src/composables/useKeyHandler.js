import { onMounted, onUnmounted } from "vue";
import { useBoardState } from "../composables/useBoardState";
import { useValueHandler } from "../composables/useValuehandler";

const { board, currentMode, selection, setValue, setEdge, setHints, setMode } = useBoardState();
const { handleCellInput } = useValueHandler();

function handleKeyPress(e) {
  if (/^[vcx]$/.test(e.key)) {
    setMode({ c: "edge", x: "hints", v: "solution" }[e.key.toLowerCase()]); // Modus wechseln
  }
  if (selection.length === 0) return; // Keine Zellen ausgewählt
  if (/^[1-9]$/.test(e.key)) {
    handleCellInput(e.key);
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
