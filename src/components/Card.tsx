import { motion } from "motion/react";
import { CardData, CardState } from "../types";

interface CardProps {
  card: CardData;
  onClick: (id: number) => void;
}

export default function Card({ card, onClick }: CardProps) {
  const isFlipped = card.state === CardState.FLIPPED || card.state === CardState.MATCHED;

  return (
    <div 
      className="relative w-full aspect-square cursor-pointer perspective-1000"
      onClick={() => onClick(card.id)}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front Side (Hidden) */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-zinc-800 rounded-xl border-2 border-zinc-700 flex items-center justify-center shadow-lg overflow-hidden">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-700 to-zinc-900 flex items-center justify-center">
             <div className="text-zinc-500 text-4xl font-bold opacity-20">?</div>
          </div>
        </div>

        {/* Back Side (Revealed) */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-white rounded-xl border-2 border-zinc-200 flex items-center justify-center shadow-lg overflow-hidden"
          style={{ transform: "rotateY(180deg)" }}
        >
          <img 
            src={card.imageUrl} 
            alt="Card content" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {card.state === CardState.MATCHED && (
            <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
              <div className="bg-emerald-500 text-white p-1 rounded-full shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
