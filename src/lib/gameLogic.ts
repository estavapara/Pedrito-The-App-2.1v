/**
 * Tic Tac Toe Minimax
 */
export function getBestMoveTicTacToe(board: (string | null)[], isHard: boolean): number {
  if (!isHard && Math.random() > 0.5) {
    const available = board.map((v, i) => v === null ? i : -1).filter(i => i !== -1);
    return available[Math.floor(Math.random() * available.length)];
  }

  const minimax = (tempBoard: (string | null)[], depth: number, isMaximizing: boolean): number => {
    const winner = checkWinnerTicTacToe(tempBoard);
    if (winner === 'O') return 10 - depth;
    if (winner === 'X') return depth - 10;
    if (!tempBoard.includes(null)) return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (tempBoard[i] === null) {
          tempBoard[i] = 'O';
          const score = minimax(tempBoard, depth + 1, false);
          tempBoard[i] = null;
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (tempBoard[i] === null) {
          tempBoard[i] = 'X';
          const score = minimax(tempBoard, depth + 1, true);
          tempBoard[i] = null;
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  };

  let bestScore = -Infinity;
  let move = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = 'O';
      const score = minimax(board, 0, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

export function checkWinnerTicTacToe(board: (string | null)[]): string | null {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return null;
}

/**
 * Connect 4 Heuristic AI
 */
export function getBestMoveConnect4(board: (string | null)[][], difficulty: string): number {
  const ROWS = 6;
  const COLS = 7;

  if (difficulty === 'easy' && Math.random() > 0.3) {
    const valid = getValidMovesConnect4(board);
    return valid[Math.floor(Math.random() * valid.length)];
  }

  // Simple lookahead
  const validMoves = getValidMovesConnect4(board);
  
  // Check if can win in next move
  for (const col of validMoves) {
    const tempBoard = copyBoard(board);
    dropPiece(tempBoard, col, 'Yellow');
    if (checkWinnerConnect4(tempBoard) === 'Yellow') return col;
  }

  // Block player win
  for (const col of validMoves) {
    const tempBoard = copyBoard(board);
    dropPiece(tempBoard, col, 'Red');
    if (checkWinnerConnect4(tempBoard) === 'Red') return col;
  }

  // Otherwise, pick center or random
  if (validMoves.includes(3)) return 3;
  return validMoves[Math.floor(Math.random() * validMoves.length)];
}

function getValidMovesConnect4(board: (string | null)[][]): number[] {
  return board[0].map((v, i) => v === null ? i : -1).filter(i => i !== -1);
}

function copyBoard(board: (string | null)[][]) {
  return board.map(row => [...row]);
}

function dropPiece(board: (string | null)[][], col: number, player: string) {
  for (let r = 5; r >= 0; r--) {
    if (!board[r][col]) {
      board[r][col] = player;
      return;
    }
  }
}

export function checkWinnerConnect4(board: (string | null)[][]): string | null {
  const ROWS = 6;
  const COLS = 7;

  // Horizontal
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (board[r][c] && board[r][c] === board[r][c + 1] && board[r][c] === board[r][c + 2] && board[r][c] === board[r][c + 3])
        return board[r][c];
    }
  }
  // Vertical
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS; c++) {
      if (board[r][c] && board[r][c] === board[r + 1][c] && board[r][c] === board[r + 2][c] && board[r][c] === board[r + 3][c])
        return board[r][c];
    }
  }
  // Diagonal /
  for (let r = 3; r < ROWS; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (board[r][c] && board[r][c] === board[r - 1][c + 1] && board[r][c] === board[r - 2][c + 2] && board[r][c] === board[r - 3][c + 3])
        return board[r][c];
    }
  }
  // Diagonal \
  for (let r = 0; r < ROWS - 3; r++) {
    for (let c = 0; c < COLS - 3; c++) {
      if (board[r][c] && board[r][c] === board[r + 1][c + 1] && board[r][c] === board[r + 2][c + 2] && board[r][c] === board[r + 3][c + 3])
        return board[r][c];
    }
  }

  return null;
}

/**
 * Rock Paper Scissors AI
 */
export function getAIMoveRPS(history: string[]): string {
  if (history.length === 0) return ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)];
  
  // Simple "beat the most frequent" logic
  const counts: {[key: string]: number} = { rock: 0, paper: 0, scissors: 0 };
  history.forEach(m => counts[m]++);
  
  const mostFrequent = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  
  // Harder AI tries to counter the player
  const counters: {[key: string]: string} = {
    rock: 'paper',
    paper: 'scissors',
    scissors: 'rock'
  };
  
  return Math.random() > 0.3 ? counters[mostFrequent] : ['rock', 'paper', 'scissors'][Math.floor(Math.random() * 3)];
}
