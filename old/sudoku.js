const board = document.querySelector('#sudoku-board');

function createSudokuGrid() {
  for (let i = 0; i < 81; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');

    // Container für Ecken-Notizen
    const edgeHints = document.createElement('div');
    edgeHints.classList.add('edge-hints');

    const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];
    for (let n = 1; n <= 4; n++) {
      const div = document.createElement('div');
      div.classList.add(`${positions[n - 1]}`);
      //div.textContent = n; // Testweise einkommentieren, um alle zu sehen
      edgeHints.appendChild(div);
    }

    // Container für Mittige Notizen
    const centerHints = document.createElement('div');
    centerHints.classList.add('center-hints');
    //centerHints.textContent = '123'; // Beispiel-Notiz

    // Container für die endgültige Lösung
    const solution = document.createElement('div');
    solution.classList.add('solution');
    //solution.textContent = (i % 9) + 1; // Beispiel-Befüllung

    // Alles zusammenfügen
    cell.appendChild(edgeHints);
    cell.appendChild(centerHints);
    cell.appendChild(solution);
    board.appendChild(cell);
  }
}

createSudokuGrid();