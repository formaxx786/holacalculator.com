import React, { useState } from 'react';
import Spline from '@splinetool/react-spline';
import { motion } from 'framer-motion';
import { Sparkles, HelpCircle } from 'lucide-react';

export default function Hero3DCanvas() {
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Standard math symbols to float around in the fallback interactive scene
  const mathSymbols = [
    { char: '√', size: 'text-6xl', color: 'text-emerald-400', x: '10%', y: '20%', duration: 8, delay: 0 },
    { char: 'π', size: 'text-5xl', color: 'text-blue-400', x: '80%', y: '15%', duration: 10, delay: 1 },
    { char: '∫', size: 'text-7xl', color: 'text-purple-400', x: '75%', y: '65%', duration: 12, delay: 2 },
    { char: '∑', size: 'text-6xl', color: 'text-yellow-400', x: '15%', y: '70%', duration: 9, delay: 0.5 },
    { char: 'x²', size: 'text-4xl', color: 'text-rose-400', x: '50%', y: '80%', duration: 7, delay: 3 },
    { char: '÷', size: 'text-5xl', color: 'text-cyan-400', x: '45%', y: '15%', duration: 11, delay: 1.5 }
  ];

  return (
    <div className="relative w-full h-[420px] md:h-[500px] rounded-3xl overflow-hidden bg-[#0c0f13] border border-[#242b38]/50 shadow-[0_20px_50px_rgba(0,0,0,0.4)] flex items-center justify-center select-none">
      
      {/* Absolute grid decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Spline Canvas element */}
      {!hasError && (
        <div className={`w-full h-full transition-opacity duration-700 ${loading ? 'opacity-0 absolute' : 'opacity-100'}`}>
          <Spline
            scene="https://prod.spline.design/OKv6g183P2w2sP93/scene.splinecode"
            onLoad={() => setLoading(false)}
            onError={() => {
              setHasError(true);
              setLoading(false);
            }}
          />
        </div>
      )}


      {/* Graceful interactive placeholder & fallback if loading or spline fails */}
      {(hasError || loading) && (
        <div className="absolute inset-0 w-full h-full flex flex-col justify-between p-8 overflow-hidden z-10">
          {/* Logo Badge */}
          <div className="flex justify-between items-start w-full z-10">
            <div className="flex flex-col">
              <span className="text-[10px] text-emerald-500 uppercase font-mono tracking-widest">
                {hasError ? "FALLBACK // SIMULATOR MODE" : "INITIALIZING // 3D ENGINE"}
              </span>
              <h3 className="text-lg font-bold font-header tracking-tight text-white uppercase mt-0.5">
                HC-3D VIRTUAL GRID
              </h3>
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[#1c222b] border-t border-white/10 border-b-2 border-black/85 text-emerald-400 shadow-sm animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          {/* Floating Math Symbols */}
          {mathSymbols.map((sym, idx) => (
            <motion.div
              key={idx}
              initial={{ x: 0, y: 0, rotate: 0 }}
              animate={{
                y: [0, -25, 0],
                rotate: [0, 360],
                scale: [1, 1.08, 1]
              }}
              transition={{
                duration: sym.duration,
                repeat: Infinity,
                delay: sym.delay,
                ease: 'easeInOut'
              }}
              style={{ left: sym.x, top: sym.y }}
              className={`absolute font-mono font-black ${sym.size} ${sym.color} drop-shadow-[0_0_12px_rgba(255,255,255,0.12)] cursor-pointer select-none z-10 active:scale-125 transition-transform`}
            >
              {sym.char}
            </motion.div>
          ))}

          {/* Center Callout */}
          <div className="flex flex-col items-center text-center max-w-sm mx-auto my-auto z-10 font-mono">
            <HelpCircle className="w-10 h-10 text-emerald-400/50 mb-3 animate-bounce" />
            <p className="text-xs text-neutral-400 leading-relaxed uppercase tracking-wider">
              {loading ? "loading complex math matrices..." : "interactive workspace active. click or drag symbols to play."}
            </p>
          </div>

          {/* Bottom hardware labels */}
          <div className="flex items-center justify-between w-full z-10 border-t border-[#242b38]/50 pt-4 text-[9px] font-mono text-neutral-500 uppercase">
            <span>MODEL: FX-991 CANVAS</span>
            <span>SYSTEM STATUS: {loading ? "CONNECTING..." : "NORMAL"}</span>
          </div>
        </div>
      )}
    </div>
  );
}
