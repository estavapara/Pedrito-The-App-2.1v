/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import TicTacToe from './components/TicTacToe';
import Connect4 from './components/Connect4';
import RockPaperScissors from './components/RockPaperScissors';
import ContactForm from './components/ContactForm';
import { GameType } from './types';
import { cn } from './lib/utils';

export default function App() {
  const [activeGame, setActiveGame] = React.useState<GameType>('tic-tac-toe');
  const [isDark, setIsDark] = React.useState(true);

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const renderGame = () => {
    switch (activeGame) {
      case 'tic-tac-toe': return <TicTacToe />;
      case 'connect-4': return <Connect4 />;
      case 'rock-paper-scissors': return <RockPaperScissors />;
      case 'contact': return <ContactForm />;
      default: return <TicTacToe />;
    }
  };

  return (
    <div className="min-h-screen flex bg-background text-on-background selection:bg-primary/30">
      <Sidebar 
        activeGame={activeGame} 
        onSetGame={setActiveGame} 
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
      />
      
      <main className="flex-1 md:ml-72 p-4 md:p-8 relative overflow-hidden flex flex-col">
        {/* Background Decorative Gradient Aura */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent pointer-events-none"></div>

        <section className="relative z-10 flex-1 flex flex-col pt-12 md:pt-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeGame}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <div className="flex-1 glass-card p-6 md:p-10 flex flex-col items-center justify-center relative overflow-hidden">
                {renderGame()}
              </div>
            </motion.div>
          </AnimatePresence>
          
          <footer className="mt-8 flex justify-between items-center">
             <div className="flex space-x-2">
               <div className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded text-[10px] font-black uppercase tracking-tighter">CONNECTED: PORT 8080</div>
               <div className="px-3 py-1 bg-on-surface/5 text-on-surface-variant border border-on-surface/10 rounded text-[10px] font-black uppercase tracking-tighter">VERSION 2.4.1</div>
             </div>
             <div className="text-primary text-sm font-black tracking-tighter italic uppercase">
               SYSTEM READY...
             </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
