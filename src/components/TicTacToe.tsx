import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, User, Bot, Trophy } from 'lucide-react';
import { Difficulty, Player } from '../types';
import { getBestMoveTicTacToe, checkWinnerTicTacToe } from '../lib/gameLogic';
import { cn } from '../lib/utils';

export default function TicTacToe() {
  const [board, setBoard] = React.useState<(Player)[]>(Array(9).fill(null));
  const [isXNext, setIsXNext] = React.useState(true);
  const [vsAI, setVsAI] = React.useState(true);
  const [difficulty, setDifficulty] = React.useState<Difficulty>('medium');
  const [winner, setWinner] = React.useState<string | null>(null);
  const [winningLine, setWinningLine] = React.useState<number[] | null>(null);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine(null);
  };

  const handleMove = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    
    const gameWinner = checkWinnerTicTacToe(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (!newBoard.includes(null)) {
      setWinner('draw');
    } else {
      setIsXNext(!isXNext);
    }
  };

  // AI Move
  React.useEffect(() => {
    if (vsAI && !isXNext && !winner) {
      const timer = setTimeout(() => {
        const aiMove = getBestMoveTicTacToe(board, difficulty === 'hard');
        if (aiMove !== -1) handleMove(aiMove);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isXNext, vsAI, winner, board, difficulty]);

  return (
    <div className="flex flex-col items-center max-w-2xl mx-auto w-full">
      <header className="text-center mb-8">
        <h2 className="text-4xl font-black text-primary italic tracking-tight mb-2 uppercase">Gato</h2>
        <p className="text-on-surface-variant font-medium">El clásico duelo de tres en línea.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-8">
        <div className="glass-card p-6 flex flex-col gap-4">
          <label className="text-sm font-bold text-primary flex items-center gap-2">
            <User size={16} /> MODO DE JUEGO
          </label>
          <div className="flex bg-surface-container-low rounded-full p-1 border border-primary/10">
            <button 
              onClick={() => { setVsAI(true); resetGame(); }}
              className={cn("flex-1 py-2 rounded-full font-bold text-sm transition-all", vsAI ? "bg-primary text-on-primary shadow-lg" : "text-on-surface-variant hover:text-primary")}
            >
              Contra IA
            </button>
            <button 
              onClick={() => { setVsAI(false); resetGame(); }}
              className={cn("flex-1 py-2 rounded-full font-bold text-sm transition-all", !vsAI ? "bg-primary text-on-primary shadow-lg" : "text-on-surface-variant hover:text-primary")}
            >
              2 Jugadores
            </button>
          </div>
          
          <AnimatePresence>
            {vsAI && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 pt-2 border-t border-primary/5"
              >
                <label className="text-sm font-bold text-primary flex items-center gap-2">
                  <Bot size={16} /> DIFICULTAD
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                    <button
                      key={d}
                      onClick={() => { setDifficulty(d); resetGame(); }}
                      className={cn(
                        "py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border transition-all",
                        difficulty === d 
                          ? "bg-secondary text-on-secondary border-secondary shadow-md" 
                          : "border-outline-variant text-on-surface/50 hover:border-primary/50"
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

        <div className="glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="text-center z-10">
            <p className="text-xs font-black text-primary tracking-[0.2em] mb-2 uppercase">ESTADO DEL JUEGO</p>
            {winner ? (
              <div className="flex flex-col items-center gap-2">
                <Trophy size={32} className="text-yellow-400 mb-1" />
                <h3 className="text-2xl font-bold text-on-surface">
                  {winner === 'draw' ? '¡Empate!' : `¡Ganador ${winner}!`}
                </h3>
                <button onClick={resetGame} className="btn-primary mt-2 text-sm">Reiniciar</button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className={cn("text-3xl font-black transition-all", isXNext ? "text-primary scale-125" : "text-on-surface/20")}>X</div>
                <div className="w-px h-8 bg-outline-variant"></div>
                <div className={cn("text-3xl font-black transition-all", !isXNext ? "text-primary scale-125 font-bold" : "text-on-surface/20")}>O</div>
              </div>
            )}
          </div>
          {/* Ambient Glow */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 blur-[80px] rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(0,219,232,0.05)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleMove(i)}
            className="w-20 h-20 md:w-28 md:h-28 glass-card flex items-center justify-center text-4xl md:text-5xl font-black transition-colors"
            disabled={!!cell || !!winner || (vsAI && !isXNext)}
          >
            <AnimatePresence>
              {cell && (
                <motion.span
                  initial={{ scale: 0, rotate: -45 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className={cn(
                    "drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]",
                    cell === 'X' ? 'text-primary' : 'text-white'
                  )}
                >
                  {cell}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>

      <button onClick={resetGame} className="mt-12 text-primary/60 hover:text-primary flex items-center gap-2 font-bold transition-all group">
         <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
         REINICIAR TABLERO
      </button>
    </div>
  );
}
