
import React from 'react';
import { motion } from 'framer-motion';
import { Position } from '../types';

interface ValentineCardProps {
  noCount: number;
  noPosition: Position;
  isNoVisible: boolean;
  yesScale: number;
  onNoHover: () => void;
  onNoClick: () => void;
  onYesClick: () => void;
}

const ValentineCard: React.FC<ValentineCardProps> = ({
  noCount,
  noPosition,
  isNoVisible,
  yesScale,
  onNoHover,
  onNoClick,
  onYesClick,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      className="bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl text-center flex flex-col items-center justify-center border-4 border-pink-200"
    >
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-7xl mb-6"
      >
        💝
      </motion.div>
      
      <h1 className="font-romantic text-4xl md:text-6xl text-pink-600 mb-8 font-bold leading-tight">
        Will You Be My Valentine?
      </h1>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center min-h-[150px] w-full relative">
        <motion.button
          onClick={onYesClick}
          style={{ scale: yesScale }}
          whileHover={{ scale: yesScale + 0.1 }}
          whileTap={{ scale: yesScale * 0.9 }}
          className="px-8 py-4 bg-gradient-to-r from-pink-500 to-red-500 text-white rounded-full text-xl font-bold shadow-lg hover:shadow-pink-400/50 transition-shadow z-20"
        >
          ❤️ Yes
        </motion.button>

        {isNoVisible && (
          <motion.button
            onMouseEnter={onNoHover}
            onClick={onNoClick}
            animate={{ x: noPosition.x, y: noPosition.y }}
            transition={{ type: 'spring', damping: 12, stiffness: 200 }}
            className="px-8 py-4 bg-gray-100 text-gray-700 rounded-full text-xl font-bold border-2 border-gray-200 hover:bg-gray-200 transition-colors z-30"
          >
            💔 No
          </motion.button>
        )}
      </div>

      <p className="mt-8 text-pink-400 font-medium italic">
        {noCount === 0 && "Think carefully... 😉"}
        {noCount > 0 && noCount < 3 && "Wait, what? You clicked the wrong one? 🧐"}
        {noCount >= 3 && noCount < 6 && "Oh come on, catch me if you can! 🏃💨"}
        {noCount >= 6 && "Look, there's only one choice left! ❤️"}
      </p>
    </motion.div>
  );
};

export default ValentineCard;
