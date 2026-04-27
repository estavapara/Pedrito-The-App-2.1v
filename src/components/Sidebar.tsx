import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Grid3X3, CircleDot, Scissors, MessageSquare, Sun, Moon } from 'lucide-react';
import { GameType } from '../types';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeGame: GameType;
  onSetGame: (game: GameType) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Sidebar({ activeGame, onSetGame, isDark, onToggleTheme }: SidebarProps) {
  const [isOpen, setIsOpen] = React.useState(true);

  const menuItems = [
    { id: 'tic-tac-toe', label: 'Tic Tac Toe', icon: Grid3X3 },
    { id: 'connect-4', label: 'Connect 4', icon: CircleDot },
    { id: 'rock-paper-scissors', label: 'Piedra, Papel, Tijera', icon: Scissors },
    { id: 'contact', label: 'Contacto', icon: MessageSquare },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 glass-card rounded-full text-primary"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.aside
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="fixed left-0 top-0 h-screen w-72 glass-nav z-40 flex flex-col shadow-2xl"
          >
            <div className="p-6 border-b border-outline-variant flex items-center justify-between">
              <span className="font-black text-2xl tracking-tighter text-primary">AQUACORE</span>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 text-on-surface-variant hover:text-primary md:hidden"
              >
                <X size={24} />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              <div className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold mb-4 px-2">Juegos Disponibles</div>
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeGame === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSetGame(item.id as GameType)}
                    className={cn(
                      "w-full flex items-center gap-4 p-3 rounded-lg transition-all group relative overflow-hidden",
                      isActive 
                        ? "bg-surface-container-high text-on-surface border-l-4 border-primary shadow-[0_0_15px_rgba(0,219,232,0.2)]" 
                        : "hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface"
                    )}
                  >
                    <Icon size={20} className={cn("transition-transform group-hover:scale-110", isActive && "text-primary")} />
                    <span className="font-bold">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="p-6 bg-surface-container-lowest border-t border-outline-variant space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">Modo Oscuro</span>
                <button 
                  onClick={onToggleTheme}
                  className={cn(
                    "w-12 h-6 rounded-full relative p-1 transition-colors cursor-pointer",
                    isDark ? "bg-primary" : "bg-outline-variant"
                  )}
                >
                  <motion.div 
                    animate={{ x: isDark ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="w-4 h-4 bg-on-primary rounded-full"
                  />
                </button>
              </div>
              <div className="text-[10px] text-on-surface-variant/50 font-medium uppercase tracking-widest text-center">
                VERSION 2.4.1 • AQUA SYSTEMS
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      
      {/* Sidebar Close Button for Desktop toggle if needed - or just leave it hideable */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 hidden md:flex items-center justify-center w-12 h-12 glass-card rounded-full text-primary hover:scale-110 transition-transform"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
    </>
  );
}
