export type GameType = 'tic-tac-toe' | 'connect-4' | 'rock-paper-scissors' | 'contact';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type Player = 'X' | 'O' | 'Red' | 'Yellow' | null;

export interface GameState {
  board: (string | null)[];
  currentPlayer: string;
  winner: string | 'draw' | null;
  isGameOver: boolean;
}

export interface ContactData {
  name: string;
  email: string;
  opinion: string;
}
