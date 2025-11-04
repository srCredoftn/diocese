import { motion } from 'motion/react';

// Icône de croix stylisée
export function CrossIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.path
        d="M12 2L12 22M12 2L10 2L10 10L2 10L2 14L10 14L10 22L14 22L14 14L22 14L22 10L14 10L14 2L12 2Z"
        fill="currentColor"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
    </svg>
  );
}

// Motif de vitrail stylisé
export function StainedGlassPattern() {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-[0.03] pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="stained-glass" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <motion.circle
              cx="100" cy="100" r="80"
              fill="currentColor"
              className="text-[#2596be]"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M100,20 L180,100 L100,180 L20,100 Z"
              fill="currentColor"
              className="text-[#62b3d1]"
              initial={{ scale: 0, rotate: 0 }}
              animate={{ scale: 1, rotate: 45 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
          </pattern>
        </defs>
        <rect width="800" height="800" fill="url(#stained-glass)" />
      </svg>
    </div>
  );
}

// Arche gothique décorative
export function GothicArch({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.path
        d="M10 300 L10 100 Q10 50 50 20 L100 0 L150 20 Q190 50 190 100 L190 300"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.path
        d="M30 280 L30 110 Q30 70 60 45 L100 30 L140 45 Q170 70 170 110 L170 280"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.2 }}
      />
    </svg>
  );
}

// Rosace décorative
export function Rosace({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <motion.circle
        cx="100" cy="100" r="90"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0, rotate: 0 }}
        animate={{ pathLength: 1, rotate: 360 }}
        transition={{ duration: 3, ease: "easeInOut" }}
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.line
          key={i}
          x1="100" y1="100"
          x2={100 + Math.cos(angle * Math.PI / 180) * 90}
          y2={100 + Math.sin(angle * Math.PI / 180) * 90}
          stroke="currentColor"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut", delay: i * 0.1 }}
        />
      ))}
      <motion.circle
        cx="100" cy="100" r="60"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
      />
      <motion.circle
        cx="100" cy="100" r="30"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        opacity="0.2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut", delay: 0.8 }}
      />
    </svg>
  );
}

// Élément décoratif avec parallax
export function ParallaxDecoration({ 
  children, 
  speed = 0.5,
  className = ""
}: { 
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      style={{
        y: 0,
      }}
      whileInView={{
        y: [0, -50 * speed, 0],
      }}
      viewport={{ once: false }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      {children}
    </motion.div>
  );
}

// Lumière divine animée
export function DivineLightBeam({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white/20 via-[#2596be]/10 to-transparent"
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ 
          opacity: [0, 0.6, 0],
          scaleY: [0, 1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ transformOrigin: "top" }}
      />
    </div>
  );
}
