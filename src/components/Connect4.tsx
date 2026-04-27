import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, User, Bot, Trophy } from 'lucide-react';
import { Difficulty } from '../types';
import { getBestMoveConnect4, checkWinnerConnect4 } from '../lib/gameLogic';
import { cn } from '../lib/utils';

type Cell = 'Red' | 'Yellow' | null;

export default function Connect4() {
  const ROWS = 6;
  const COLS = 7;
  const [board, setBoard] = React.useState<Cell[][]>(
    Array(ROWS).fill(null).map(() => Array(COLS).fill(null))
  );
  const [isRedNext, setIsRedNext] = React.useState(true);
  const [vsAI, setVsAI] = React.useState(true);
  const [difficulty, setDifficulty] = React.useState<Difficulty>('medium');
  const [winner, setWinner] = React.useState<string | null>(null);

  const resetGame = () => {
    setBoard(Array(ROWS).fill(null).map(() => Array(COLS).fill(null)));
    setIsRedNext(true);
    setWinner(null);
  };

  const handleMove = (col: number) => {
    if (winner || board[0][col]) return;

    const newBoard = board.map(row => [...row]);
    let rowPlaced = -1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (!newBoard[r][col]) {
        newBoard[r][col] = isRedNext ? 'Red' : 'Yellow';
        rowPlaced = r;
        break;
      }
    }

    if (rowPlaced === -1) return;

    setBoard(newBoard);
    const gameWinner = checkWinnerConnect4(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (newBoard.every(row => row.every(cell => cell !== null))) {
      setWinner('draw');
    } else {
      setIsRedNext(!isRedNext);
    }
  };

  // AI Move
  React.useEffect(() => {
    if (vsAI && !isRedNext && !winner) {
      const timer = setTimeout(() => {
        const aiMove = getBestMoveConnect4(board, difficulty);
        if (aiMove !== -1) handleMove(aiMove);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isRedNext, vsAI, winner, board, difficulty]);

  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto w-full">
      <header className="text-center mb-8">
        <h2 className="text-4xl font-black text-primary italic tracking-tight mb-2 uppercase">Conecta 4</h2>
        <p className="text-on-surface-variant font-medium">Alinea cuatro fichas antes que tu oponente.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-12">
        <div className="glass-card p-6 flex flex-col gap-4">
          <label className="text-sm font-bold text-primary flex items-center gap-2">
            <User size={16} /> CONFIGURACIÓN
          </label>
          <div className="flex bg-surface-container-low rounded-full p-1">
            <button 
              onClick={() => { setVsAI(true); resetGame(); }}
              className={cn("flex-1 py-2 rounded-full font-bold text-sm transition-all", vsAI ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-primary")}
            >
              Contra IA
            </button>
            <button 
              onClick={() => { setVsAI(false); resetGame(); }}
              className={cn("flex-1 py-2 rounded-full font-bold text-sm transition-all", !vsAI ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-primary")}
            >
              2 Jugadores
            </button>
          </div>
          
          <AnimatePresence>
            {vsAI && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="space-y-4 pt-2 border-t border-primary/5"
              >
                <div className="grid grid-cols-3 gap-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => { setDifficulty(d); resetGame(); }}
                      className={cn(
                        "py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border transition-all",
                        difficulty === d ? "bg-secondary text-on-secondary border-secondary" : "border-outline-variant text-on-surface/50 hover:border-primary/50"
                      )}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="glass-card p-6 flex flex-col items-center justify-center">
          <div className="text-center">
            {winner ? (
              <div className="flex flex-col items-center gap-2">
                <Trophy size={32} className="text-yellow-400 mb-1" />
                <h3 className="text-2xl font-bold text-on-surface uppercase tracking-tight">
                  {winner === 'draw' ? '¡Empate!' : `¡Gana ${winner === 'Red' ? 'Rojo' : 'Amarillo'}!`}
                </h3>
              </div>
            ) : (
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center gap-1">
                  <div className={cn("w-8 h-8 rounded-full shadow-lg transition-all", isRedNext ? "bg-red-500 scale-125 ring-4 ring-red-500/20" : "bg-red-900/30 opacity-50")}></div>
                  <span className="text-[10px] font-black uppercase text-red-500/70">ROJO</span>
                </div>
                <div className="w-px h-10 bg-outline-variant"></div>
                <div className="flex flex-col items-center gap-1">
                  <div className={cn("w-8 h-8 rounded-full shadow-lg transition-all", !isRedNext ? "bg-yellow-400 scale-125 ring-4 ring-yellow-400/20" : "bg-yellow-900/30 opacity-50")}></div>
                  <span className="text-[10px] font-black uppercase text-yellow-400/70">AMARILLO</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 md:p-8 rounded-2xl bg-surface-bright border-4 border-primary/30 grid grid-cols-7 gap-3 shadow-inner relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent pointer-events-none"></div>
        
        {Array(COLS).fill(null).map((_, c) => (
          <div key={c} className="flex flex-col gap-3">
            {Array(ROWS).fill(null).map((_, r) => {
              const cell = board[r][c];
              return (
                <button 
                  key={r}
                  onClick={() => handleMove(c)}
                  disabled={!!winner || (vsAI && !isRedNext)}
                  className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-surface shadow-inner border border-outline-variant transition-all hover:bg-surface-container-high relative overflow-hidden flex items-center justify-center p-0.5"
                >
                  <AnimatePresence>
                    {cell && (
                      <motion.div
                        initial={{ y: -300 }}
                        animate={{ y: 0 }}
                        transition={{ type: 'spring', damping: 15 }}
                        className={cn(
                          "w-full h-full rounded-full shadow-lg",
                          cell === 'Red' ? "bg-primary shadow-[0_0_15px_rgba(0,219,232,0.6)]" : "bg-white shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                        )}
                      />
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <button onClick={resetGame} className="mt-12 text-primary/60 hover:text-primary flex items-center gap-2 font-bold transition-all group uppercase tracking-widest text-xs">
         <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
         REINICIAR TABLERO
      </button>
    </div>
  );
}
