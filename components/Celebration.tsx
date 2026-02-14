
import React from 'react';
import { motion } from 'framer-motion';

const Celebration: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className="bg-white/95 backdrop-blur-lg p-8 md:p-14 rounded-[3rem] shadow-[0_20px_50px_rgba(255,100,100,0.3)] text-center flex flex-col items-center justify-center border-4 border-red-100"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ 
          duration: 0.8, 
          delay: 0.2, 
          scale: { duration: 0.5 },
          rotate: { repeat: Infinity, duration: 4 }
        }}
        className="text-8xl mb-6"
      >
        💖
      </motion.div>

      <h2 className="font-romantic text-5xl md:text-6xl text-red-600 mb-6 font-bold">
        Yaaay! 💖
      </h2>
      
      <div className="space-y-4 text-xl md:text-2xl text-pink-700 font-semibold leading-relaxed">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          You just made my heart the happiest in the world!
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.0 }}
        >
          From this moment, you’re officially my Valentine.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5 }}
        >
          I promise unlimited love, endless smiles, and forever together vibes.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, type: 'spring' }}
        className="mt-10"
      >
        <p className="font-romantic text-4xl text-red-500 font-bold">
          Happy Valentine’s Day, my special one! ❤️✨
        </p>
      </motion.div>

      <motion.div
        animate={{ 
          opacity: [0.3, 1, 0.3],
          scale: [0.9, 1.1, 0.9]
        }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-8 text-pink-300"
      >
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="text-2xl">❤️</span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Celebration;
