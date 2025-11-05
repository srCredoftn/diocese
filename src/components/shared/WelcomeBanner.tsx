import { motion } from 'motion/react';
import { Church, Cross, Sparkles } from 'lucide-react';

export function WelcomeBanner() {
  return (
    <div className="container mx-auto px-4 py-4 mt-12 lg:mt-20">
      <div className="flex justify-center">
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2596be] to-[#62b3d1] flex items-center justify-center shadow-lg shadow-[#2596be]/20"
          >
            <Church className="w-6 h-6 text-white" />
          </motion.div>

          <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2596be]/10 to-[#62b3d1]/10 border border-[#2596be]/20 rounded-full text-[#2596be] text-lg">
            <Cross className="w-5 h-5" />
            Mot de bienvenue
            <Sparkles className="w-5 h-5" />
          </span>
        </div>
      </div>

      <div className="mt-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-4xl lg:text-5xl text-gray-900 font-medium leading-tight"
        >
          Bienvenue dans notre{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2596be] to-[#62b3d1]">Archidiocèse</span>
        </motion.h2>
      </div>
    </div>
  );
}
