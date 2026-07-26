"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { audio } from "@/utils/audio";
import { useThemeStore } from "@/store/theme";

export function BreakableBlock({ 
  children, 
  id,
  cover,
  onUnlock,
  bgTexture = "stone",
  bgFilter = "none",
  bgOverlay
}: { 
  children: React.ReactNode; 
  id: string;
  cover?: React.ReactNode;
  onUnlock?: () => void;
  bgTexture?: string;
  bgFilter?: string;
  bgOverlay?: string;
}) {
  const [crackLevel, setCrackLevel] = useState(0);
  const [broken, setBroken] = useState(false);
  const decreasePickaxe = useThemeStore((s) => s.decreasePickaxe);
  const selectedPickaxe = useThemeStore((s) => s.selectedPickaxe);
  const soundEnabled = useThemeStore((s) => s.soundEnabled);
  
  // Stronger pickaxe = fewer hits required
  const hitsRequired = selectedPickaxe === 'netherite' ? 2 : selectedPickaxe === 'diamond' ? 5 : 10;

  const handleClick = (e: React.MouseEvent) => {
    if (broken) return;
    
    audio.setEnabled(soundEnabled);
    audio.playMine();
    
    decreasePickaxe();
    const next = crackLevel + (10 / hitsRequired); // scale visual crack level appropriately
    setCrackLevel(next);
    
    if (next >= 10) {
      setBroken(true);
      if (onUnlock) onUnlock();
    }
  };

  return (
    <div 
      className="relative cursor-pointer transition-transform active:scale-[0.98] select-none"
      onClick={handleClick}
    >
      <AnimatePresence>
        {!broken && (
          <motion.div
            exit={{ opacity: 0, scale: 1.1, filter: "blur(4px)" }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-20 overflow-hidden rounded-sm"
          >
            {cover ? (
              <div className="absolute inset-0">{cover}</div>
            ) : (
              <div 
                className="absolute inset-0"
                style={{ 
                  borderWidth: "3px",
                  borderStyle: "solid",
                  borderTopColor: "rgba(255, 255, 255, 0.25)",
                  borderLeftColor: "rgba(255, 255, 255, 0.25)",
                  borderBottomColor: "rgba(0, 0, 0, 0.55)",
                  borderRightColor: "rgba(0, 0, 0, 0.55)",
                  boxShadow: "inset 0 0 10px rgba(0,0,0,0.5)",
                }}
              >
                <div 
                  className="absolute inset-0 -z-10"
                  style={{ 
                    backgroundImage: `url('/minecraft/${bgTexture}.png')`,
                    backgroundSize: "64px", // tile size
                    imageRendering: "pixelated",
                    filter: bgFilter
                  }}
                />
                {bgOverlay && (
                  <div 
                    className="absolute inset-0 -z-10"
                    style={{ background: bgOverlay }}
                  />
                )}
              </div>
            )}
            
            {crackLevel > 0 && crackLevel < 10 && (
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `url('/minecraft/destroy_stage_${Math.min(9, Math.floor(crackLevel))}.png')`,
                  backgroundSize: "100% 100%",
                  backgroundRepeat: "no-repeat",
                  imageRendering: "pixelated",
                  opacity: 0.9,
                }}
              />
            )}
            
            {!cover && (
              <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                 <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "#FFF", background: "rgba(0,0,0,0.5)", padding: "2px 6px" }}>
                   Mine this block
                 </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className={!broken ? "pointer-events-none" : ""}>
        {children}
      </div>
    </div>
  );
}
