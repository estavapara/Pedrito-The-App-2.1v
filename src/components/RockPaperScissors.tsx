import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Hand, Scissors as ScissorsIcon, RockingChair as Rock, RefreshCw, Trophy, User, Bot } from 'lucide-react';
import { getAIMoveRPS } from '../lib/gameLogic';
import { cn } from '../lib/utils';

type Choice = 'rock' | 'paper' | 'scissors';

export default function RockPaperScissors() {
  const [playerChoice, setPlayerChoice] = React.useState<Choice | null>(null);
  const [aiChoice, setAiChoice] = React.useState<Choice | null>(null);
  const [result, setResult] = React.useState<'win' | 'lose' | 'draw' | null>(null);
  const [history, setHistory] = React.useState<Choice[]>([]);
  const [score, setScore] = React.useState({ player: 0, ai: 0 });
  const [isAnimating, setIsAnimating] = React.useState(false);

  const choices: { id: Choice; icon: any; label: string }[] = [
    { id: 'rock', icon: Rock, label: 'Piedra' },
    { id: 'paper', icon: Hand, label: 'Papel' },
    { id: 'scissors', icon: ScissorsIcon, label: 'Tijera' },
  ];

  const handlePlay = (choice: Choice) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setPlayerChoice(null);
    setAiChoice(null);
    setResult(null);

    // Simulate "counting" animation
    setTimeout(() => {
      const ai = getAIMoveRPS(history);
      setPlayerChoice(choice);
      setAiChoice(ai as Choice);
      setHistory(prev => [...prev, choice]);
      
      const gameResult = determineWinner(choice, ai as Choice);
      setResult(gameResult);
      
      if (gameResult === 'win') setScore(prev => ({ ...prev, player: prev.player + 1 }));
      if (gameResult === 'lose') setScore(prev => ({ ...prev, ai: prev.ai + 1 }));
      
      setIsAnimating(false);
    }, 1500);
  };

  const determineWinner = (p: Choice, a: Choice): 'win' | 'lose' | 'draw' => {
    if (p === a) return 'draw';
    if (
      (p === 'rock' && a === 'scissors') ||
      (p === 'paper' && a === 'rock') ||
      (p === 'scissors' && a === 'paper')
    ) return 'win';
    return 'lose';
  };

  const resetScore = () => {
    setScore({ player: 0, ai: 0 });
    setHistory([]);
    setPlayerChoice(null);
    setAiChoice(null);
    setResult(null);
  };

  return (
    <div className="flex flex-col items-center max-w-4xl mx-auto w-full">
      <header className="text-center mb-12">
        <h2 className="text-4xl font-black text-primary italic tracking-tight mb-2 uppercase">Piedra, Papel o Tijera</h2>
        <p className="text-on-surface-variant font-medium">Besa la suerte en un duelo de velocidad mental.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12">
        {/* Player Box */}
        <div className="glass-card p-8 flex flex-col items-center gap-6 relative overflow-hidden">
          <div className="flex items-center gap-2 text-primary font-black uppercase text-xs tracking-widest">
            <User size={14} /> JUGADOR
          </div>
          <div className="text-6xl font-bold text-on-surface">{score.player}</div>
          <div className="w-32 h-32 flex items-center justify-center bg-surface-container rounded-3xl border border-primary/20">
            {playerChoice ? (
               <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  {choices.find(c => c.id === playerChoice)?.icon({ size: 64, className: "text-primary" })}
               </motion.div>
            ) : isAnimating ? (
               <motion.div 
                 animate={{ y: [-10, 10, -10] }}
                 transition={{ repeat: Infinity, duration: 0.5 }}
               >
                 <Rock size={64} className="text-primary/30" />
               </motion.div>
            ) : (
               <span className="text-on-surface/20 text-xs font-bold uppercase">Esperando...</span>
            )}
          </div>
          <div className="absolute top-0 right-0 p-2 opacity-5">
            <User size={120} />
          </div>
        </div>

        {/* Result Area */}
        <div className="flex flex-col items-center justify-center gap-4">
          <AnimatePresence mode="wait">
             {result ? (
               <motion.div 
                 key="result"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="flex flex-col items-center gap-2"
               >
                 <span className={cn(
                   "text-4xl font-black uppercase tracking-tighter italic",
                   result === 'win' ? "text-primary" : result === 'lose' ? "text-red-500" : "text-on-surface/50"
                 )}>
                   {result === 'win' ? '¡Ganaste!' : result === 'lose' ? 'Perdiste' : 'Empate'}
                 </span>
                 <Trophy className={cn("transition-all", result === 'win' ? "text-yellow-400 scale-125" : "text-on-surface/10")} />
               </motion.div>
             ) : isAnimating ? (
               <motion.div 
                 key="vs"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="text-4xl font-black italic text-primary/40"
               >
                 VS
               </motion.div>
             ) : null}
          </AnimatePresence>
        </div>

        {/* AI Box */}
        <div className="glass-card p-8 flex flex-col items-center gap-6 relative overflow-hidden">
          <div className="flex items-center gap-2 text-secondary font-black uppercase text-xs tracking-widest">
            <Bot size={14} /> COMPUTADORA
          </div>
          <div className="text-6xl font-bold text-on-surface">{score.ai}</div>
          <div className="w-32 h-32 flex items-center justify-center bg-surface-container rounded-3xl border border-secondary/20">
            {aiChoice ? (
               <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  {choices.find(c => c.id === aiChoice)?.icon({ size: 64, className: "text-secondary" })}
               </motion.div>
            ) : isAnimating ? (
               <motion.div 
                 animate={{ y: [-10, 10, -10] }}
                 transition={{ repeat: Infinity, duration: 0.5, delay: 0.1 }}
               >
                 <Rock size={64} className="text-secondary/30" />
               </motion.div>
            ) : (
               <span className="text-on-surface/20 text-xs font-bold uppercase">Listo</span>
            )}
          </div>
          <div className="absolute top-0 left-0 p-2 opacity-5">
            <Bot size={120} />
          </div>
        </div>
      </div>

      <div className="flex gap-4 md:gap-8 justify-center w-full">
        {choices.map((c) => (
          <button
            key={c.id}
            onClick={() => handlePlay(c.id)}
            disabled={isAnimating}
            className="group flex flex-col items-center gap-4"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 glass-card rounded-2xl flex items-center justify-center group-hover:bg-primary/20 group-active:scale-95 transition-all group-hover:border-primary border-transparent border-2 shadow-lg group-hover:shadow-primary/20 relative">
               <c.icon size={40} className="text-on-surface group-hover:text-primary transition-colors" />
               <div className="absolute -bottom-2 px-3 py-1 bg-primary text-on-primary text-[10px] font-black rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                 {c.label}
               </div>
            </div>
          </button>
        ))}
      </div>

      <button onClick={resetScore} className="mt-16 text-on-surface/40 hover:text-primary flex items-center gap-2 font-bold transition-all group uppercase tracking-widest text-[10px]">
         <RefreshCw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
         REINICIAR MARCADOR
      </button>
    </div>
  );
}
