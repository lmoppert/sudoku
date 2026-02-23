/* This module defines a sample Sudoku board with some pre-filled values, hints, and solutions. */
import { useBoardState } from "@/composables/useBoardState";

const { board } = useBoardState();
function setCell(row, col, value, board) {
  board[row][col].value = value;
  board[row][col].given = true;
}

export function useSampleBoard() {
  /* Create a sample Sudoku puzzle */
  setCell(0, 1, "4", board);
  setCell(0, 6, "2", board);
  setCell(0, 8, "6", board);
  setCell(1, 0, "3", board);
  setCell(1, 5, "8", board);
  setCell(1, 6, "9", board);
  setCell(2, 4, "1", board);
  setCell(3, 0, "5", board);
  setCell(3, 5, "1", board);
  setCell(3, 7, "4", board);
  setCell(4, 0, "9", board);
  setCell(4, 6, "3", board);
  setCell(5, 2, "4", board);
  setCell(5, 4, "8", board);
  setCell(5, 8, "7", board);
  setCell(6, 2, "1", board);
  setCell(6, 3, "7", board);
  setCell(6, 7, "6", board);
  setCell(7, 0, "7", board);
  setCell(8, 1, "2", board);
  setCell(8, 4, "4", board);
  setCell(8, 7, "8", board);
}

export function useSampleHints() {
  /* Add some hints and edge marks to the sample board */
  board[0][0].edges = ["1"];
  board[1][1].edges = ["1"];
  board[2][8].edges = ["8"];
  board[2][6].edges = ["8"];
  board[4][3].edges = ["4"];
  board[4][5].edges = ["4"];
  board[3][6].edges = ["6"];
  board[5][6].edges = ["6"];
  board[3][8].edges = ["9"];
  board[5][7].edges = ["9"];
  board[7][6].edges = ["4"];
  board[7][8].edges = ["4"];
  board[7][3].hints = ["1", "8"];
  board[8][3].hints = ["1", "8"];
  board[8][6].value = "7";
  board[6][0].value = "4";
}
