import React from 'react';
import { motion } from 'motion/react';
import { TealLogoCircle } from './BrandMark';

interface SplashScreenProps {
  onDismiss?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDismiss }) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      onClick={onDismiss}
      className="fixed inset-0 z-50 bg-white flex flex-col items-center justify-center gap-4 select-none cursor-pointer"
      aria-label="شاشة الترحيب - كوزمتك خالد"
    >
      <motion.div
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <TealLogoCircle size="lg" />
      </motion.div>

      <div className="text-center space-y-0.5">
        <h1 className="text-2xl font-extrabold text-[#0F5257] tracking-tight">
          كوزمتك خالد
        </h1>
        <p className="text-xs font-semibold text-[#4E7478]">
          للعطور والكوزماتك
        </p>
      </div>
    </motion.div>
  );
};
