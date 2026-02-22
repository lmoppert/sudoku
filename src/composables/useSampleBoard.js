/* This module defines a sample Sudoku board with some pre-filled values, hints, and solutions. */
function setCell(row, col, value, cells) {
  cells[row][col].value = value;
  cells[row][col].given = true;
}

export function useSampleBoard(cells) {
  /* Create a sample Sudoku puzzle */
  setCell(0, 1, 4, cells);
  setCell(0, 6, 2, cells);
  setCell(0, 8, 6, cells);
  setCell(1, 0, 3, cells);
  setCell(1, 5, 8, cells);
  setCell(1, 6, 9, cells);
  setCell(2, 4, 1, cells);
  setCell(3, 0, 5, cells);
  setCell(3, 5, 1, cells);
  setCell(3, 7, 4, cells);
  setCell(4, 0, 9, cells);
  setCell(4, 6, 3, cells);
  setCell(5, 2, 4, cells);
  setCell(5, 4, 8, cells);
  setCell(5, 8, 7, cells);
  setCell(6, 2, 1, cells);
  setCell(6, 3, 7, cells);
  setCell(6, 7, 6, cells);
  setCell(7, 0, 7, cells);
  setCell(8, 1, 2, cells);
  setCell(8, 4, 4, cells);
  setCell(8, 7, 8, cells);
}

export function useSampleHints(cells) {
  /* Add some hints and edge marks to the sample board */
  cells[0][0].edges = [1];
  cells[1][1].edges = [1];
  cells[2][8].edges = [8];
  cells[2][6].edges = [8];
  cells[4][3].edges = [4];
  cells[4][5].edges = [4];
  cells[3][6].edges = [6];
  cells[5][6].edges = [6];
  cells[3][8].edges = [9];
  cells[5][7].edges = [9];
  cells[6][0].edges = [4];
  cells[8][0].edges = [4];
  cells[7][3].hints = [1, 8];
  cells[8][3].hints = [1, 8];
  cells[8][6].value = 7;
}
