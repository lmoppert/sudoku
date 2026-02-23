/* This module defines a sample Sudoku board with some pre-filled values, hints, and solutions. */
import { useBoardState } from "@/composables/useBoardState";

const { board } = useBoardState();

function setCell(row, col, value) {
  board[row][col].value = value;
  board[row][col].given = true;
}

export function useSampleBoard() {
  /* Create a sample Sudoku puzzle */
  setCell(0, 1, "4");
  setCell(0, 6, "2");
  setCell(0, 8, "6");
  setCell(1, 0, "3");
  setCell(1, 5, "8");
  setCell(1, 6, "9");
  setCell(2, 4, "1");
  setCell(3, 0, "5");
  setCell(3, 5, "1");
  setCell(3, 7, "4");
  setCell(4, 0, "9");
  setCell(4, 6, "3");
  setCell(5, 2, "4");
  setCell(5, 4, "8");
  setCell(5, 8, "7");
  setCell(6, 2, "1");
  setCell(6, 3, "7");
  setCell(6, 7, "6");
  setCell(7, 0, "7");
  setCell(8, 1, "2");
  setCell(8, 4, "4");
  setCell(8, 7, "8");
}

export function useSampleHints() {
  /* Add some hints and edge marks to the sample board */
  board[2][0].edges = ["8"];
  board[2][6].edges = ["8"];
  board[2][8].edges = ["8"];
  board[3][6].edges = ["6", "8"];
  board[3][8].edges = ["8", "9"];
  board[4][3].edges = ["4"];
  board[4][5].edges = ["4"];
  board[5][6].edges = ["6"];
  board[5][7].edges = ["9"];
  board[7][4].edges = ["6"];
  board[7][5].edges = ["6"];
  board[7][6].edges = ["4"];
  board[7][8].edges = ["4"];
  board[3][2].hints = ["2", "8"];
  board[3][2].mark = "gold";
  board[4][2].hints = ["2", "8"];
  board[4][2].mark = "gold";
  board[4][7].hints = ["2", "5"];
  board[4][7].mark = "orange";
  board[0][0].value = "8";
  board[0][7].value = "1";
  board[1][1].value = "1";
  board[2][0].value = "2";
  board[4][8].value = "1";
  board[5][0].value = "1";
  board[6][0].value = "4";
  board[6][1].value = "8";
  board[7][3].value = "8";
  board[7][6].value = "1";
  board[7][8].value = "4";
  board[8][0].value = "6";
  board[8][3].value = "1";
  board[8][6].value = "7";
  board[7][3].hints = ["1", "8"];
  board[8][3].hints = ["1", "8"];
}

export function useExtremeBoard() {
  setCell(0, 2, "5");
  setCell(0, 3, "3");
  setCell(1, 0, "8");
  setCell(1, 7, "2");
  setCell(2, 1, "7");
  setCell(2, 4, "1");
  setCell(2, 6, "5");
  setCell(3, 0, "4");
  setCell(3, 5, "5");
  setCell(3, 6, "3");
  setCell(4, 1, "1");
  setCell(4, 4, "7");
  setCell(4, 8, "6");
  setCell(5, 2, "3");
  setCell(5, 3, "2");
  setCell(5, 7, "8");
  setCell(6, 1, "6");
  setCell(6, 3, "5");
  setCell(6, 8, "9");
  setCell(7, 2, "4");
  setCell(7, 7, "3");
  setCell(8, 5, "9");
  setCell(8, 6, "7");
}
