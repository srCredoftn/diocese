import { motion } from 'motion/react';

export function ClosingParagraph() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -6 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl text-center bg-white/95 border-l-4 border-[#2596be] px-6 py-6 rounded-2xl shadow-lg text-[#2596be] text-xl lg:text-2xl rolled-card"
        >
          Ensemble, continuons à bâtir une Église accueillante, missionnaire et au service de tous, particulièrement des plus démunis. Que le Seigneur vous bénisse abondamment.
        </motion.div>
      </div>
    </div>
  );
}
