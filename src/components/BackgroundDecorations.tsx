import { motion } from 'motion/react';
import { useTheme } from './ThemeProvider';

interface ParticleProps {
  size: number;
  color: string;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

function FloatingParticle({ size, color, x, y, delay, duration }: ParticleProps) {
  return (
    <motion.div
      className="absolute rounded-full opacity-60"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        left: `${x}%`,
        top: `${y}%`,
      }}
      animate={{
        x: [-20, 20, -20],
        y: [-20, 20, -20],
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.8, 0.3],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  );
}

export function BackgroundDecorations() {
  const { theme, colorScheme } = useTheme();

  // Color schemes for different themes
  const colorSchemes = {
    blue: {
      primary: theme === 'dark' ? '#6366f1' : '#4f46e5',
      secondary: theme === 'dark' ? '#06b6d4' : '#0891b2',
      accent: theme === 'dark' ? '#8b5cf6' : '#7c3aed',
      pink: theme === 'dark' ? '#ec4899' : '#db2777',
    },
    purple: {
      primary: theme === 'dark' ? '#8b5cf6' : '#7c3aed',
      secondary: theme === 'dark' ? '#06b6d4' : '#0891b2',
      accent: theme === 'dark' ? '#a855f7' : '#9333ea',
      pink: theme === 'dark' ? '#ec4899' : '#db2777',
    },
    green: {
      primary: theme === 'dark' ? '#10b981' : '#059669',
      secondary: theme === 'dark' ? '#06b6d4' : '#0891b2',
      accent: theme === 'dark' ? '#34d399' : '#10b981',
      pink: theme === 'dark' ? '#ec4899' : '#db2777',
    },
    orange: {
      primary: theme === 'dark' ? '#f59e0b' : '#d97706',
      secondary: theme === 'dark' ? '#06b6d4' : '#0891b2',
      accent: theme === 'dark' ? '#fbbf24' : '#f59e0b',
      pink: theme === 'dark' ? '#ec4899' : '#db2777',
    },
    pink: {
      primary: theme === 'dark' ? '#ec4899' : '#db2777',
      secondary: theme === 'dark' ? '#06b6d4' : '#0891b2',
      accent: theme === 'dark' ? '#f43f5e' : '#e11d48',
      pink: theme === 'dark' ? '#f472b6' : '#ec4899',
    },
  };

  const colors = colorSchemes[colorScheme];

  // Generate random particles
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    size: Math.random() * 8 + 4,
    color: Object.values(colors)[Math.floor(Math.random() * 4)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 5,
    duration: Math.random() * 4 + 6,
  }));

  const orbOpacity = theme === 'dark' ? 0.2 : 0.1;
  const glowOpacity = theme === 'dark' ? 0.15 : 0.08;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large gradient orbs */}
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors.accent} 0%, transparent 70%)`,
          opacity: orbOpacity,
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [orbOpacity, orbOpacity * 1.5, orbOpacity],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute -top-40 -right-40 w-80 h-80 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors.secondary} 0%, transparent 70%)`,
          opacity: orbOpacity,
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [orbOpacity, orbOpacity * 1.8, orbOpacity],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full"
        style={{
          background: `radial-gradient(circle, ${colors.primary} 0%, transparent 70%)`,
          opacity: orbOpacity,
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [orbOpacity, orbOpacity * 2, orbOpacity],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <FloatingParticle key={particle.id} {...particle} />
      ))}

      {/* Complex geometric shapes */}
      <motion.div
        className="absolute top-1/4 right-16 w-32 h-32"
        style={{
          background: `conic-gradient(from 0deg, transparent, ${colors.pink}, transparent)`,
          borderRadius: '50%',
          opacity: glowOpacity,
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute bottom-1/3 left-16 w-24 h-24"
        style={{
          background: `conic-gradient(from 180deg, transparent, ${colors.accent}, transparent)`,
          borderRadius: '50%',
          opacity: glowOpacity,
        }}
        animate={{
          rotate: [360, 0],
          scale: [1.1, 0.9, 1.1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      {/* Animated lines and curves */}
      <motion.div
        className="absolute top-1/2 left-1/3 w-64 h-1"
        style={{
          background: `linear-gradient(90deg, transparent, ${colors.primary}, transparent)`,
          opacity: glowOpacity,
        }}
        animate={{
          scaleX: [0, 1, 0],
          opacity: [0, glowOpacity * 2, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      <motion.div
        className="absolute bottom-1/4 right-1/3 w-1 h-64"
        style={{
          background: `linear-gradient(0deg, transparent, ${colors.secondary}, transparent)`,
          opacity: glowOpacity,
        }}
        animate={{
          scaleY: [0, 1, 0],
          opacity: [0, glowOpacity * 2, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Interactive hover effects */}
      <motion.div
        className="absolute top-1/3 left-1/2 w-16 h-16 rounded-full cursor-pointer"
        style={{
          background: `radial-gradient(circle, ${colors.primary} 0%, transparent 100%)`,
          opacity: glowOpacity,
        }}
        whileHover={{
          scale: 2,
          opacity: glowOpacity * 3,
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [glowOpacity, glowOpacity * 1.5, glowOpacity],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Bottom gradient wash */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-96"
        style={{
          background: `linear-gradient(0deg, ${colors.primary}15 0%, transparent 100%)`,
        }}
        animate={{
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Corner accents */}
      <motion.div
        className="absolute top-16 right-16 w-3 h-3 rounded-full"
        style={{ backgroundColor: colors.pink }}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.4, 1, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />

      <motion.div
        className="absolute bottom-16 left-16 w-2 h-2 rounded-full"
        style={{ backgroundColor: colors.accent }}
        animate={{
          scale: [1.2, 0.8, 1.2],
          opacity: [0.6, 1, 0.6],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
    </div>
  );
}