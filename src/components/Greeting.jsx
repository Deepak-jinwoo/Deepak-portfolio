import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const greetings = ["Hello", "Hola", "Bonjour", "नमस्ते", "Ciao", "こんにちは"];

const Greeting = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < greetings.length) {
      const timer = setTimeout(() => {
        setIndex(index + 1);
      }, 400);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [index, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background overflow-hidden">
      <AnimatePresence mode="wait">
        {index < greetings.length && (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15, transition: { duration: 0.15 } }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold text-primary font-headline tracking-tighter"
          >
            {greetings[index]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Greeting;
