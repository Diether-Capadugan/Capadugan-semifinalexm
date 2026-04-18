export interface CellType {
  isBomb: boolean;
  count: number;
  revealed: boolean;
}

export const generateBoard = (
  rows: number,
  cols: number,
  bombCount: number,
): CellType[][] => {
  let board = createEmptyBoard(rows, cols);
  board = placeBombs(board, rows, cols, bombCount);
  board = calculateNumbers(board, rows, cols);
  return board;
};

const createEmptyBoard = (rows: number, cols: number): CellType[][] => {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      isBomb: false,
      count: 0,
      revealed: false,
    })),
  );
};

const placeBombs = (
  board: CellType[][],
  rows: number,
  cols: number,
  bombCount: number,
): CellType[][] => {
  let placed = 0;
  while (placed < bombCount) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);

    if (!board[r][c].isBomb) {
      board[r][c].isBomb = true;
      placed++;
    }
  }
  return board;
};

const calculateNumbers = (
  board: CellType[][],
  rows: number,
  cols: number,
): CellType[][] => {
  const directions = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c].isBomb) continue;

      let count = 0;
      directions.forEach(([dr, dc]) => {
        const nr = r + dr;
        const nc = c + dc;

        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
          if (board[nr][nc].isBomb) count++;
        }
      });

      board[r][c].count = count;
    }
  }

  return board;
};
