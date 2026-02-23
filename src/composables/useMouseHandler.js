import { useBoardState } from "../composables/useBoardState";
const { board, selection } = useBoardState();

function showMatching(row, col) {
  const value = board[row][col].value;
  board[row][col].matching = true;
  board.forEach((r, rIndex) => {
    r.forEach((cell, cIndex) => {
      cell.matching = cell.value === value;
    });
  });
}

export function useMouseHandler() {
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
    // Wenn die angeklickte Zelle vorgegeben ist, zeige die passenden Zellen an, aber ändere die
    // Auswahl nicht
    if (board[row][col].given) showMatching(row, col);
    // Die bestehende Auswahl löschen
    for (const cell of selection) {
      board[cell.row][cell.col].selected = false;
    }
    selection.splice(0, selection.length);
    toggleSelection(row, col); // Erste Zelle auswählen
  }

  return {
    toggleSelection,
    startMultiSelect,
  };
}
