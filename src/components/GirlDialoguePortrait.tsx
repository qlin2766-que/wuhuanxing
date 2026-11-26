import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { assets } from '../utils/assets';

export type GirlIdentity = 'student' | 'art_practitioner' | 'creator';

interface GirlDialoguePortraitProps {
  identity?: GirlIdentity;
  visible: boolean;
}

export const GirlDialoguePortrait: React.FC<GirlDialoguePortraitProps> = ({
  identity,
  visible,
}) => {
  const portrait =
    identity === 'student'
      ? assets.images.girlDialogueStudent
      : identity === 'art_practitioner'
      ? assets.images.girlDialogueArtPractitioner
      : identity === 'creator'
      ? assets.images.girlDialogueCreator
      : null;

  return (
    <AnimatePresence>
      {visible && portrait && (
        <motion.div
          key={identity}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 right-0 sm:right-[4%] md:right-[8%] lg:right-[11%] xl:right-[13%] z-[45] pointer-events-none select-none flex items-end justify-end h-[56vh] sm:h-[64vh] md:h-[72vh] lg:h-[76vh] max-h-[780px]"
          id="girl_dialogue_portrait"
        >
          <img
            src={portrait.src}
            alt={portrait.alt}
            className="h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
