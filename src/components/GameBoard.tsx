import { useState, useEffect, useCallback } from 'react';
import { CardData, CardState, ThemeType } from '../types';
import Card from './Card';
import { generateThemeImages } from '../services/imageService';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Trophy, Timer, Hash, Sparkles } from 'lucide-react';

interface GameBoardProps {
  theme: ThemeType;
}

export default function GameBoard({ theme }: GameBoardProps) {
  const [cards, setCards] = useState<CardData[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [isBusy, setIsBusy] = useState(false);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isGameWon, setIsGameWon] = useState(false);

  const initGame = useCallback(async () => {
    setIsLoading(true);
    setIsGameWon(false);
    setMoves(0);
    setMatches(0);
    setStartTime(null);
    setElapsedTime(0);
    setFlippedCards([]);
    
    const imageUrls = await generateThemeImages(theme);
    
    const initialCards: CardData[] = [];
    // Create 8 pairs
    for (let i = 0; i < 8; i++) {
      const imageUrl = imageUrls[i] || `https://picsum.photos/seed/${theme}-${i}/200/200`;
      
      // Add two of each
      initialCards.push({
        id: i * 2,
        pairId: i,
        imageUrl,
        state: CardState.HIDDEN
      });
      initialCards.push({
        id: i * 2 + 1,
        pairId: i,
        imageUrl,
        state: CardState.HIDDEN
      });
    }

    // Shuffle
    const shuffledCards = initialCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    setIsLoading(false);
  }, [theme]);

  useEffect(() => {
    initGame();
  }, [initGame]);

  useEffect(() => {
    let interval: any;
    if (startTime && !isGameWon) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [startTime, isGameWon]);

  const handleCardClick = (id: number) => {
    // Prevent clicking if busy, game won, or if 2 cards are already flipped
    if (isBusy || isGameWon || flippedCards.length >= 2) return;

    const clickedCard = cards.find(c => c.id === id);
    if (!clickedCard || clickedCard.state !== CardState.HIDDEN) return;

    // Start timer on first click
    if (!startTime) {
      setStartTime(Date.now());
    }

    // Flip the card
    const newCards = cards.map(c => 
      c.id === id ? { ...c, state: CardState.FLIPPED } : c
    );
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setIsBusy(true);
      checkMatch(newFlipped, newCards);
    }
  };

  const checkMatch = (flippedIds: number[], currentCards: CardData[]) => {
    const [id1, id2] = flippedIds;
    const card1 = currentCards.find(c => c.id === id1)!;
    const card2 = currentCards.find(c => c.id === id2)!;

    if (card1.pairId === card2.pairId) {
      // Match!
      setTimeout(() => {
        setCards(prev => prev.map(c => 
          c.id === id1 || c.id === id2 
            ? { ...c, state: CardState.MATCHED } 
            : c
        ));
        setFlippedCards([]);
        setIsBusy(false);
        setMatches(m => {
          const newMatches = m + 1;
          if (newMatches === 8) {
            setIsGameWon(true);
          }
          return newMatches;
        });
      }, 600);
    } else {
      // No match
      setTimeout(() => {
        setCards(prev => prev.map(c => 
          c.id === id1 || c.id === id2 
            ? { ...c, state: CardState.HIDDEN } 
            : c
        ));
        setFlippedCards([]);
        setIsBusy(false);
      }, 1000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-12 h-12 text-indigo-500" />
        </motion.div>
        <p className="text-zinc-400 font-medium animate-pulse">AI is generating your {theme} cards...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      {/* Stats Header */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl flex items-center space-x-3">
          <Hash className="w-5 h-5 text-indigo-400" />
          <div>
            <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Moves</p>
            <p className="text-xl font-mono text-white">{moves}</p>
          </div>
        </div>
        <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl flex items-center space-x-3">
          <Timer className="w-5 h-5 text-emerald-400" />
          <div>
            <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Time</p>
            <p className="text-xl font-mono text-white">{formatTime(elapsedTime)}</p>
          </div>
        </div>
        <button 
          onClick={initGame}
          className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-2xl flex items-center justify-center space-x-3 hover:bg-zinc-800 transition-colors group"
        >
          <RefreshCw className="w-5 h-5 text-zinc-400 group-hover:rotate-180 transition-transform duration-500" />
          <span className="text-sm font-bold text-zinc-300">Reset</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-3 md:gap-4">
        {cards.map(card => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>

      {/* Win Modal */}
      <AnimatePresence>
        {isGameWon && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                <Trophy className="w-10 h-10 text-emerald-500" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-white">Victory!</h2>
                <p className="text-zinc-400">You matched all pairs in {moves} moves and {formatTime(elapsedTime)}.</p>
              </div>
              <button 
                onClick={initGame}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-indigo-500/20"
              >
                Play Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
