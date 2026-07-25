import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { 
  Volume2, 
  VolumeX, 
  History, 
  Download, 
  Trash2, 
  X, 
  Sparkles,
  Info,
  CornerDownLeft,
  ChevronRight,
  Sun,
  Moon,
  ToggleLeft,
  Settings
} from 'lucide-react';

// Math Evaluator - Safe recursive descent parser in pure TypeScript
function evaluate(expr: string): number {
  let clean = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/√\(([^)]+)\)/g, 'sqrt($1)')
    .replace(/√(\d+(?:\.\d+)?)/g, 'sqrt($1)')
    .replace(/\s+/g, '');

  let pos = 0;

  const peek = () => clean[pos] || '';
  const consume = () => clean[pos++] || '';

  const parseNumber = (): number => {
    let start = pos;
    if (peek() === '-') consume();
    while (/[0-9.]/.test(peek())) consume();
    const sub = clean.substring(start, pos);
    const val = parseFloat(sub);
    if (isNaN(val)) throw new Error('Invalid number');
    return val;
  };

  const parsePrimary = (): number => {
    let char = peek();
    
    // Parentheses
    if (char === '(') {
      consume(); // '('
      let res = parseExpression();
      if (consume() !== ')') throw new Error('Mismatched parenthesis');
      return res;
    }
    
    // Square Root
    if (clean.substring(pos, pos + 4) === 'sqrt') {
      pos += 4; // 'sqrt'
      let inner = parsePrimary();
      if (inner < 0) throw new Error('Square root of negative number');
      return Math.sqrt(inner);
    }
    
    // Number
    if (/[0-9.-]/.test(char)) {
      return parseNumber();
    }
    
    throw new Error('Unexpected character');
  };

  const parsePower = (): number => {
    let val = parsePrimary();
    while (peek() === '^') {
      consume(); // '^'
      let exponent = parsePower();
      val = Math.pow(val, exponent);
    }
    return val;
  };

  const parsePercent = (): number => {
    let val = parsePower();
    while (peek() === '%') {
      consume(); // '%'
      val = val / 100;
    }
    return val;
  };

  const parseMulDiv = (): number => {
    let val = parsePercent();
    while (true) {
      let char = peek();
      if (char === '*') {
        consume();
        val *= parsePercent();
      } else if (char === '/') {
        consume();
        let denom = parsePercent();
        if (denom === 0) throw new Error('Division by zero');
        val /= denom;
      } else {
        break;
      }
    }
    return val;
  };

  const parseExpression = (): number => {
    let val = parseMulDiv();
    while (true) {
      let char = peek();
      if (char === '+') {
        consume();
        val += parseMulDiv();
      } else if (char === '-') {
        consume();
        val -= parseMulDiv();
      } else {
        break;
      }
    }
    return val;
  };

  const result = parseExpression();
  if (pos < clean.length) {
    throw new Error('Incomplete expression');
  }
  return result;
}

type ThemeType = 'neubrutalism' | 'retro' | 'cyberpunk' | 'cozy';

interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  label: string;
  timestamp: number;
}

export default function PowerCalculator() {
  const [theme, setTheme] = useState<ThemeType>('neubrutalism');
  const [isMuted, setIsMuted] = useState(false);
  const [input, setInput] = useState('');
  const [livePreview, setLivePreview] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [editingLabelId, setEditingLabelId] = useState<string | null>(null);
  const [editingLabelText, setEditingLabelText] = useState('');

  // Memory function (simulating classic calculator memory storage)
  const [memory, setMemory] = useState<number>(0);

  // 3D Mouse Parallax Tilt and Specular Highlight Setup
  const cardRef = React.useRef<HTMLDivElement>(null);
  const rectRef = React.useRef<DOMRect | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateXSpring = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 15 });
  const rotateYSpring = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 15 });

  const glareOpacity = useSpring(useTransform(y, [-0.5, 0.5], [0.35, 0.05]), { stiffness: 150, damping: 15 });
  const glareX = useSpring(useTransform(x, [-0.5, 0.5], ['-30%', '130%']), { stiffness: 150, damping: 15 });
  const glareY = useSpring(useTransform(y, [-0.5, 0.5], ['-30%', '130%']), { stiffness: 150, damping: 15 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (!rectRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect();
    }
    const rect = rectRef.current;
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rectRef.current = null;
  };

  // Load state from localStorage on load
  useEffect(() => {
    const savedTheme = localStorage.getItem('power_calc_theme') as ThemeType;
    if (savedTheme) setTheme(savedTheme);

    const savedHistory = localStorage.getItem('power_calc_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    const savedMuted = localStorage.getItem('power_calc_muted');
    if (savedMuted) setIsMuted(savedMuted === 'true');
  }, []);

  const saveHistory = (newHistory: HistoryItem[]) => {
    setHistory(newHistory);
    localStorage.setItem('power_calc_history', JSON.stringify(newHistory));
  };

  // Sound Synthesizer (Web Audio API)
  const playSound = (freq = 800, type: OscillatorType = 'sine', duration = 0.04) => {
    if (isMuted || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("AudioContext blocked", e);
    }
  };

  // Live evaluation hook
  useEffect(() => {
    if (!input) {
      setLivePreview('');
      setErrorMsg('');
      return;
    }
    
    let parseTarget = input.trim();
    if (/[+\-×÷^]$/.test(parseTarget)) {
      parseTarget = parseTarget.slice(0, -1);
    }

    if (!parseTarget) {
      setLivePreview('');
      return;
    }

    try {
      const res = evaluate(parseTarget);
      if (isNaN(res) || !isFinite(res)) {
        setLivePreview('');
      } else {
        setLivePreview(Number(res.toFixed(10)).toString());
        setErrorMsg('');
      }
    } catch (e) {
      setLivePreview('');
    }
  }, [input]);

  const handleKeyPress = (key: string) => {
    setErrorMsg('');
    
    switch (key) {
      case 'AC':
        playSound(350, 'triangle', 0.1);
        setInput('');
        setLivePreview('');
        setErrorMsg('');
        break;
        
      case 'DEL':
        playSound(420, 'sine', 0.04);
        setInput(prev => prev.slice(0, -1));
        break;
        
      case '=':
      case 'Enter':
        if (!input) return;
        try {
          const evalResult = evaluate(input);
          if (isNaN(evalResult) || !isFinite(evalResult)) {
            throw new Error('Not a number');
          }
          
          const resultStr = Number(evalResult.toFixed(10)).toString();
          playSound(900, 'sine', 0.06);
          setTimeout(() => playSound(1350, 'sine', 0.05), 45);

          const newItem: HistoryItem = {
            id: Date.now().toString(),
            expression: input,
            result: resultStr,
            label: '',
            timestamp: Date.now()
          };
          saveHistory([newItem, ...history].slice(0, 55));

          setInput(resultStr);
          setLivePreview('');
        } catch (err: any) {
          playSound(140, 'sawtooth', 0.22);
          setErrorMsg(err.message === 'Division by zero' ? 'ERR: DIV BY ZERO' : 'ERR: SYNTAX');
        }
        break;
        
      case '±':
        playSound(550, 'sine', 0.04);
        if (!input) return;
        if (input.startsWith('-(') && input.endsWith(')')) {
          setInput(input.slice(2, -1));
        } else {
          setInput(`-(${input})`);
        }
        break;
        
      case '√':
      case 's':
        playSound(650, 'sine', 0.04);
        setInput(prev => {
          if (!prev || /[+\-×÷^]$/.test(prev)) {
            return prev + '√(';
          }
          return `√(${prev})`;
        });
        break;
        
      case '^':
        playSound(680, 'triangle', 0.04);
        setInput(prev => prev + '^');
        break;
        
      case '%':
        playSound(700, 'sine', 0.04);
        setInput(prev => prev + '%');
        break;
        
      default:
        playSound(800, 'sine', 0.03);
        setInput(prev => {
          if (key === '.') {
            const parts = prev.split(/[+\-×÷^]/);
            const lastPart = parts[parts.length - 1];
            if (lastPart.includes('.')) return prev;
          }
          return prev + key;
        });
        break;
    }
  };

  // Keyboard binding
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;

      const keyMap: { [key: string]: string } = {
        '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
        '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
        '+': '+', '-': '-', '*': '×', '/': '÷',
        '.': '.', '%': '%', '^': '^',
        'Enter': '=', '=': '=',
        'Backspace': 'DEL',
        'Escape': 'AC',
        's': '√', 'S': '√',
        'n': '±', 'N': '±'
      };

      if (keyMap[e.key] !== undefined) {
        e.preventDefault();
        handleKeyPress(keyMap[e.key]);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, history, isMuted]);

  const exportToCSV = () => {
    playSound(880, 'sine', 0.06);
    if (history.length === 0) return;
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Expression,Result,Label,Timestamp\n";
    
    history.forEach(item => {
      const formattedTime = new Date(item.timestamp).toISOString();
      const escapedLabel = item.label.replace(/"/g, '""');
      csvContent += `"${item.id}","${item.expression}","${item.result}","${escapedLabel}","${formattedTime}"\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `calc_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const clearAllHistory = () => {
    playSound(180, 'triangle', 0.15);
    saveHistory([]);
  };

  const handleStartEditLabel = (id: string, currentLabel: string) => {
    setEditingLabelId(id);
    setEditingLabelText(currentLabel);
  };

  const handleSaveLabel = (id: string) => {
    const updated = history.map(item => {
      if (item.id === id) {
        return { ...item, label: editingLabelText };
      }
      return item;
    });
    saveHistory(updated);
    setEditingLabelId(null);
  };

  const handleSelectTheme = (tName: ThemeType) => {
    playSound(950, 'sine', 0.05);
    setTheme(tName);
    localStorage.setItem('power_calc_theme', tName);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    localStorage.setItem('power_calc_muted', String(nextMuted));
    if (!nextMuted) {
      playSound(1200, 'sine', 0.05);
    }
  };

  // Keyboard shortcut layout
  const keyBindings: { [key: string]: string } = {
    'AC': 'Esc', 'DEL': '⌫', '±': 'N', '√': 'S', '^': '^', '%': '%', '÷': '/',
    '7': '7', '8': '8', '9': '9', '×': '*',
    '4': '4', '5': '5', '6': '6', '-': '-',
    '1': '1', '2': '2', '3': '3', '+': '+',
    '0': '0', '.': '.', '=': 'Enter'
  };

  return (
    <div className="w-full min-h-[90vh] flex flex-col justify-center items-center py-10 relative overflow-hidden font-header select-none">
      
      {/* Immersive Theme-based Screen Backgrounds */}
      {theme === 'neubrutalism' && (
        <div className="absolute inset-0 bg-[#FFE600]/5 -z-10 transition-all duration-500" style={{ backgroundImage: 'radial-gradient(#000000 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
      )}
      {theme === 'retro' && (
        <div className="absolute inset-0 bg-[#E8E4D7] -z-10 transition-all duration-500" style={{ backgroundImage: 'radial-gradient(#C5BFB5 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
      )}
      {theme === 'cyberpunk' && (
        <>
          <div className="absolute inset-0 bg-black -z-10 transition-all duration-500" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,240,255,0.12),transparent_70%)] -z-10" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF007A]/8 rounded-full blur-[100px] -z-10 animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00F0FF]/8 rounded-full blur-[100px] -z-10 animate-pulse" />
        </>
      )}
      {theme === 'cozy' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF5EF] via-[#F4EFEB] to-[#ECE6DC] -z-10 transition-all duration-500" />
          <div className="absolute -top-48 -left-48 w-96 h-96 bg-[#D9745B]/5 rounded-full blur-[80px] -z-10" />
          <div className="absolute -bottom-48 -right-48 w-96 h-96 bg-[#8FA89B]/8 rounded-full blur-[80px] -z-10" />
        </>
      )}

      {/* Font imports */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&family=Space+Grotesk:wght@300..700&family=Syne:wght@400..800&display=swap');
        .font-header {
          font-family: ${theme === 'cyberpunk' ? "'Syne', sans-serif" : "'Space Grotesk', sans-serif"};
        }
        .text-glow-cyber {
          text-shadow: 0 0 10px rgba(0, 240, 255, 0.6);
        }
        .text-glow-cyber-magenta {
          text-shadow: 0 0 10px rgba(255, 0, 122, 0.6);
        }
      `}</style>

      {/* Outer Shell Wrapper (Simulating elevated high-end desk chassis) */}
      <div className="w-full max-w-xl flex flex-col items-center z-10 px-4">
        
        {/* Immersive Header / Dashboard Panel */}
        <div className="w-full max-w-md flex items-center justify-between mb-5 px-3">
          {/* Logo & Model Number */}
          <div className="flex flex-col">
            <span className={`text-[10px] uppercase font-mono tracking-widest ${theme === 'cyberpunk' ? 'text-[#00F0FF]' : 'text-neutral-400'}`}>
              Professional Suite
            </span>
            <h1 className={`text-xl font-bold tracking-tight ${
              theme === 'neubrutalism' ? 'text-black font-extrabold' : 
              theme === 'retro' ? 'text-[#4A4339] font-serif font-black' : 
              theme === 'cyberpunk' ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] to-[#FF007A]' : 
              'text-[#5B5045]'
            }`}>
              HOLA HC-2000
            </h1>
          </div>

          {/* Quick Header actions */}
          <div className="flex gap-2">
            {/* Audio Toggle button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleToggleMute}
              className={`w-9 h-9 flex items-center justify-center cursor-pointer transition-all border ${
                theme === 'neubrutalism' ? 'bg-white border-black text-black shadow-[2px_2px_0px_#000] hover:bg-neutral-50' :
                theme === 'retro' ? 'bg-[#FAF8F5] border-[#C5BFB6] text-[#4A4339] hover:bg-[#EFECE6] rounded-md shadow-xs' :
                theme === 'cyberpunk' ? 'bg-zinc-950 border-[#00F0FF]/40 text-[#00F0FF] hover:border-[#00F0FF] hover:bg-zinc-900 text-glow-cyber' :
                'bg-[#FAF6EF] border-[#E9E1D2] text-[#5B5045] rounded-xl hover:bg-[#FAF6EF]/70 shadow-[2px_2px_6px_rgba(0,0,0,0.02)]'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </motion.button>

            {/* History drawer toggle */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                playSound(900, 'sine', 0.05);
                setIsHistoryOpen(true);
              }}
              className={`h-9 px-3 flex items-center justify-center cursor-pointer transition-all border gap-1.5 ${
                theme === 'neubrutalism' ? 'bg-[#00F0FF] border-black text-black shadow-[2px_2px_0px_#000]' :
                theme === 'retro' ? 'bg-[#FAF8F5] border-[#C5BFB6] text-[#4A4339] hover:bg-[#EFECE6] rounded-md shadow-xs' :
                theme === 'cyberpunk' ? 'bg-zinc-950 border-[#FF007A]/40 text-[#FF007A] hover:border-[#FF007A] hover:bg-zinc-900 text-glow-cyber-magenta' :
                'bg-[#FAF6EF] border-[#E9E1D2] text-[#5B5045] rounded-xl hover:bg-[#FAF6EF]/70 shadow-[2px_2px_6px_rgba(0,0,0,0.02)]'
              }`}
            >
              <History className="w-4 h-4" />
              {history.length > 0 && (
                <span className={`text-[9px] font-mono px-1 rounded-full ${theme === 'cyberpunk' ? 'bg-[#FF007A] text-black' : 'bg-red-500 text-white'}`}>
                  {history.length}
                </span>
              )}
            </motion.button>
          </div>
        </div>

        {/* Dynamic Interactive Theme Selector Bar */}
        <div className={`w-full max-w-md flex items-center p-1 border mb-6 rounded-2xl ${
          theme === 'neubrutalism' ? 'bg-white border-black shadow-[4px_4px_0px_#000]' :
          theme === 'retro' ? 'bg-[#FAF8F5] border-[#C5BFB6] rounded-xl shadow-xs' :
          theme === 'cyberpunk' ? 'bg-zinc-950 border-zinc-800' :
          'bg-[#F2EAE0] border-[#E9E1D2]'
        }`}>
          {(['neubrutalism', 'retro', 'cyberpunk', 'cozy'] as ThemeType[]).map((tName) => (
            <button
              key={tName}
              onClick={() => handleSelectTheme(tName)}
              className={`flex-1 py-2 text-xs font-bold capitalize transition-all cursor-pointer rounded-xl ${
                theme === tName
                  ? tName === 'neubrutalism'
                    ? 'bg-[#FFE600] border-2 border-black text-black shadow-[1.5px_1.5px_0px_#000] scale-[1.03]'
                    : tName === 'retro'
                    ? 'bg-[#98A3A2] text-white border border-[#7F8A89]'
                    : tName === 'cyberpunk'
                    ? 'bg-[#FF007A] text-black shadow-[0_0_12px_rgba(255,0,122,0.6)]'
                    : 'bg-[#D9745B] text-white shadow-md'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200/30'
              }`}
            >
              {tName === 'neubrutalism' ? 'Brutal' : tName === 'retro' ? 'Casio' : tName === 'cyberpunk' ? 'Neon' : 'Cozy'}
            </button>
          ))}
        </div>

        {/* 3D Perspective Wrapper */}
        <div style={{ perspective: 1000 }} className="w-full max-w-md relative">

          {/* Realistic Interactive Calculator Device Case */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: rotateXSpring,
              rotateY: rotateYSpring,
              transformStyle: 'preserve-3d'
            }}
            className={`w-full relative overflow-hidden ${
              theme === 'neubrutalism' ? 'bg-white border-[3px] border-black shadow-[10px_10px_0px_#000000] rounded-none p-6' :
              theme === 'retro' ? 'bg-[#EAE4D8] border-2 border-t-[#FAF8F5] border-l-[#FAF8F5] border-r-[#C5BFB5] border-b-[#C5BFB5] shadow-[0_20px_50px_rgba(0,0,0,0.12),inset_0_2px_4px_#fff] rounded-[1.5rem] p-6' :
              theme === 'cyberpunk' ? 'bg-[#050505] border-[2px] border-[#00F0FF] shadow-[0_0_40px_rgba(0,240,255,0.25)] rounded-2xl p-6 border-glow' :
              'bg-[#FAF6EF] border border-[#E9E1D2] shadow-[15px_15px_40px_#e5dfd4,-15px_-15px_40px_#ffffff] rounded-[2.5rem] p-7'
            }`}
          >
            
            {/* Glare specular highlight overlay */}
            <motion.div
              style={{
                opacity: glareOpacity,
                left: glareX,
                top: glareY,
                background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%)',
              }}
              className="absolute w-[200%] h-[200%] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-30 mix-blend-overlay transition-opacity duration-300"
            />
            
            {/* Brand Logo & SOLAR CELL (Immense visual value addition) */}
            <div className="flex items-center justify-between mb-5 px-1">
              <div className="flex flex-col">
                <span className={`text-[8px] tracking-wider uppercase font-mono ${theme === 'cyberpunk' ? 'text-[#FF007A]' : 'text-neutral-400'}`}>
                  12-digit mathematical engine
                </span>
                <span className={`text-xs font-bold tracking-tight ${theme === 'neubrutalism' ? 'text-black' : theme === 'cyberpunk' ? 'text-white' : 'text-[#5B5045]'}`}>
                  {theme === 'neubrutalism' ? 'HOLA SCIENTIFIC' : theme === 'retro' ? 'Braun Style' : theme === 'cyberpunk' ? 'NEON GRID' : 'Organic Sand'}
                </span>
              </div>
              
              {/* Fake Solar Cell (Dynamic visual feature) */}
              <div className={`w-14 h-5 border flex justify-around p-0.5 relative overflow-hidden ${
                theme === 'neubrutalism' ? 'bg-black border-black' :
                theme === 'retro' ? 'bg-[#4B3728] border-[#A89D8E] rounded-xs shadow-inner' :
                theme === 'cyberpunk' ? 'bg-zinc-950 border-[#FF007A]/50 shadow-[0_0_10px_rgba(255,0,122,0.2)] rounded-xs' :
                'bg-[#D8CDBC] border-transparent rounded-lg shadow-inner'
              }`}>
                <div className="w-[20%] h-full bg-[#BF8E61]/40 border-r border-[#6B4B32]/30" />
                <div className="w-[20%] h-full bg-[#BF8E61]/40 border-r border-[#6B4B32]/30" />
                <div className="w-[20%] h-full bg-[#BF8E61]/40 border-r border-[#6B4B32]/30" />
                <div className="w-[20%] h-full bg-[#BF8E61]/40" />
              </div>
            </div>

            {/* Dynamic LED/LCD Screen Frame */}
            <div className={`relative ${
              theme === 'neubrutalism' ? 'border-[3px] border-black bg-[#00F0FF]/10 shadow-[inset_2px_2px_0px_rgba(0,0,0,0.1)] p-5' :
              theme === 'retro' ? 'bg-[#98A393] border-4 border-t-[#7A8A77] border-l-[#7A8A77] border-r-[#BAC9B6] border-b-[#BAC9B6] p-5 text-[#242A22] shadow-[inset_3px_3px_8px_rgba(0,0,0,0.4)] rounded-md font-mono' :
              theme === 'cyberpunk' ? 'bg-[#09090D] border border-[#FF007A]/50 p-5 text-[#00F0FF] shadow-[inset_0_0_15px_rgba(0,240,255,0.15)] rounded-xl font-mono' :
              'bg-[#EADFCF] p-6 text-[#4F473E] shadow-[inset_4px_4px_10px_#ded6cb,inset_-4px_-4px_10px_rgba(255,255,255,0.4)] rounded-[1.75rem]'
            } mb-6`}>
              
              {/* Tiny LCD Status Indicators */}
              <div className="absolute top-2 left-3 flex gap-2 text-[8px] font-mono tracking-widest opacity-60">
                <span className={input.includes('√') ? 'opacity-100 font-bold' : 'opacity-20'}>RAD</span>
                <span className={!input.includes('√') ? 'opacity-100 font-bold' : 'opacity-20'}>DEG</span>
                <span className={memory !== 0 ? 'opacity-100 font-bold' : 'opacity-20'}>M</span>
                <span className="opacity-100 animate-pulse text-emerald-600 dark:text-emerald-400">● LIVE</span>
              </div>

              {/* Error Message display */}
              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute top-2 right-3 font-mono text-[9px] font-bold text-red-600 tracking-wider flex items-center gap-1"
                  >
                    <Info className="w-2.5 h-2.5" />
                    {errorMsg}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Secondary Display (Current Equation Stack) */}
              <div className={`text-right text-xs pr-1 font-mono-numbers opacity-50 min-h-[1.25rem] truncate mb-2 mt-2 select-all ${
                theme === 'cyberpunk' ? 'text-glow-cyber text-[#00F0FF]' : ''
              }`}>
                {input || ' '}
              </div>

              {/* Primary Value Display */}
              <div className="flex flex-col items-end">
                <div className={`text-right w-full text-4xl font-extrabold font-mono tracking-tight break-all leading-tight ${
                  theme === 'cyberpunk' ? 'text-glow-cyber text-[#00F0FF]' : ''
                }`}>
                  {input || '0'}
                </div>
                
                {/* Reactive Live Output preview */}
                {livePreview && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    className={`text-right w-full text-lg mt-1 pr-1 font-mono-numbers ${
                      theme === 'cyberpunk' ? 'text-glow-cyber-magenta text-[#FF007A]' : ''
                    }`}
                  >
                    = {livePreview}
                  </motion.div>
                )}
              </div>
            </div>

            {/* Calculator Tactile Keypad */}
            <div className="grid grid-cols-4 gap-3.5">
              
              {/* First utility row */}
              {['AC', 'DEL', '±', '÷'].map((char) => (
                <motion.button
                  key={char}
                  whileTap={{ scale: 0.92, y: 1 }}
                  onClick={() => handleKeyPress(char)}
                  className={`py-4 cursor-pointer text-xl font-bold font-header transition-all flex flex-col items-center justify-center relative ${
                    theme === 'neubrutalism' ? 'bg-[#00F0FF] border-[3px] border-black shadow-[3px_3px_0px_#000] text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none' :
                    theme === 'retro' ? 'bg-[#8E9B9A] text-white border border-[#7F8A89] hover:bg-[#859291] rounded-lg shadow-md active:shadow-inner' :
                    theme === 'cyberpunk' ? 'bg-zinc-950 border border-[#00F0FF]/35 text-[#00F0FF] hover:border-[#00F0FF] hover:bg-zinc-900 hover:shadow-[0_0_12px_rgba(0,240,255,0.25)] rounded-xl' :
                    'bg-[#EAE4DA] text-[#6E6459] rounded-2xl shadow-[inset_1px_1px_2px_#ffffff] hover:bg-[#ded6cc]'
                  }`}
                >
                  <span>{char}</span>
                  {keyBindings[char] && (
                    <span className={`text-[8px] font-mono pointer-events-none absolute bottom-1 right-1.5 opacity-40`}>
                      {keyBindings[char]}
                    </span>
                  )}
                </motion.button>
              ))}

              {/* Standard Number / Operator Matrix */}
              {[
                ['7', '8', '9', '×'],
                ['4', '5', '6', '-'],
                ['1', '2', '3', '+']
              ].map((row) => (
                row.map((char) => (
                  <motion.button
                    key={char}
                    whileTap={{ scale: 0.92, y: 1 }}
                    onClick={() => handleKeyPress(char)}
                    className={`py-4 cursor-pointer text-xl font-bold font-header transition-all flex flex-col items-center justify-center relative ${
                      // Neubrutalism styling
                      theme === 'neubrutalism'
                        ? ['×', '-', '+'].includes(char)
                          ? 'bg-[#FFE600] border-[3px] border-black shadow-[3px_3px_0px_#000] text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'
                          : 'bg-white border-[3px] border-black shadow-[3px_3px_0px_#000] text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'
                      // Retro styling
                        : theme === 'retro'
                        ? ['×', '-', '+'].includes(char)
                          ? 'bg-[#CBBFB0] text-black border border-[#B5AB9C] hover:bg-[#C2B5A5] rounded-lg shadow-md active:shadow-inner'
                          : 'bg-[#FAF8F5] text-[#332E27] border border-[#E0DACE] hover:bg-[#FAF8F5]/90 rounded-lg shadow-md active:shadow-inner'
                      // Cyberpunk styling
                        : theme === 'cyberpunk'
                        ? ['×', '-', '+'].includes(char)
                          ? 'bg-[#150F15] text-[#FF007A] border border-[#FF007A]/40 hover:bg-[#1E111E] hover:border-[#FF007A] hover:shadow-[0_0_12px_rgba(255,0,122,0.25)] rounded-xl text-glow-cyber-magenta'
                          : 'bg-[#0E0E0E] text-zinc-300 border border-zinc-800 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_0_12px_rgba(0,240,255,0.2)] rounded-xl'
                      // Cozy styling
                        : ['×', '-', '+'].includes(char)
                        ? 'bg-[#92A79C] text-white shadow-[2px_2px_5px_rgba(0,0,0,0.05)] hover:bg-[#859B8F] rounded-2xl'
                        : 'bg-[#FAF6EF] text-[#4F473E] shadow-[3px_3px_8px_#e5dfd4,-3px_-3px_8px_#ffffff] hover:bg-[#FAF6EF]/70 rounded-2xl'
                    }`}
                  >
                    <span>{char}</span>
                    {keyBindings[char] && (
                      <span className={`text-[8px] font-mono pointer-events-none absolute bottom-1 right-1.5 opacity-40`}>
                        {keyBindings[char]}
                      </span>
                    )}
                  </motion.button>
                ))
              ))}

              {/* Bottom Row */}
              {['0', '.', '√', '^'].map((char) => (
                <motion.button
                  key={char}
                  whileTap={{ scale: 0.92, y: 1 }}
                  onClick={() => handleKeyPress(char)}
                  className={`py-4 cursor-pointer text-xl font-bold font-header transition-all flex flex-col items-center justify-center relative ${
                    theme === 'neubrutalism'
                      ? ['√', '^'].includes(char)
                        ? 'bg-[#FFE600] border-[3px] border-black shadow-[3px_3px_0px_#000] text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'
                        : 'bg-white border-[3px] border-black shadow-[3px_3px_0px_#000] text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none'
                      : theme === 'retro'
                      ? ['√', '^'].includes(char)
                        ? 'bg-[#CBBFB0] text-black border border-[#B5AB9C] hover:bg-[#C2B5A5] rounded-lg shadow-md active:shadow-inner'
                        : 'bg-[#FAF8F5] text-[#332E27] border border-[#E0DACE] hover:bg-[#FAF8F5]/90 rounded-lg shadow-md active:shadow-inner'
                      : theme === 'cyberpunk'
                      ? ['√', '^'].includes(char)
                        ? 'bg-[#150F15] text-[#FF007A] border border-[#FF007A]/40 hover:bg-[#1E111E] hover:border-[#FF007A] hover:shadow-[0_0_12px_rgba(255,0,122,0.25)] rounded-xl text-glow-cyber-magenta'
                        : 'bg-[#0E0E0E] text-zinc-300 border border-zinc-800 hover:border-[#00F0FF] hover:text-[#00F0FF] hover:shadow-[0_0_12px_rgba(0,240,255,0.2)] rounded-xl'
                      : ['√', '^'].includes(char)
                      ? 'bg-[#92A79C] text-white shadow-[2px_2px_5px_rgba(0,0,0,0.05)] hover:bg-[#859B8F] rounded-2xl'
                      : 'bg-[#FAF6EF] text-[#4F473E] shadow-[3px_3px_8px_#e5dfd4,-3px_-3px_8px_#ffffff] hover:bg-[#FAF6EF]/70 rounded-2xl'
                  }`}
                >
                  <span>{char}</span>
                  {keyBindings[char] && (
                    <span className={`text-[8px] font-mono pointer-events-none absolute bottom-1 right-1.5 opacity-40`}>
                      {keyBindings[char]}
                    </span>
                  )}
                </motion.button>
              ))}

              {/* Percent key */}
              <motion.button
                whileTap={{ scale: 0.92, y: 1 }}
                onClick={() => handleKeyPress('%')}
                className={`py-4 cursor-pointer text-xl font-bold font-header transition-all flex flex-col items-center justify-center relative ${
                  theme === 'neubrutalism' ? 'bg-[#FFE600] border-[3px] border-black shadow-[3px_3px_0px_#000] text-black active:translate-x-[3px] active:translate-y-[3px] active:shadow-none' :
                  theme === 'retro' ? 'bg-[#CBBFB0] text-black border border-[#B5AB9C] hover:bg-[#C2B5A5] rounded-lg shadow-md active:shadow-inner' :
                  theme === 'cyberpunk' ? 'bg-[#150F15] text-[#FF007A] border border-[#FF007A]/40 hover:bg-[#1E111E] hover:border-[#FF007A] hover:shadow-[0_0_12px_rgba(255,0,122,0.25)] rounded-xl text-glow-cyber-magenta' :
                  'bg-[#92A79C] text-white shadow-[2px_2px_5px_rgba(0,0,0,0.05)] hover:bg-[#859B8F] rounded-2xl'
                }`}
              >
                <span>%</span>
                <span className={`text-[8px] font-mono pointer-events-none absolute bottom-1 right-1.5 opacity-40`}>%</span>
              </motion.button>

              {/* Double Column Equal Key (Primary Interaction Accent) */}
              <motion.button
                whileTap={{ scale: 0.94, y: 1.5 }}
                onClick={() => handleKeyPress('=')}
                className={`col-span-2 py-4 cursor-pointer text-xl font-bold font-header transition-all flex flex-col items-center justify-center relative ${
                  theme === 'neubrutalism' ? 'bg-[#FF007A] text-white border-[3px] border-black shadow-[3px_3px_0px_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none' :
                  theme === 'retro' ? 'bg-[#D47E60] text-white border border-[#BA6A4E] hover:bg-[#CB7457] rounded-lg shadow-md active:shadow-inner' :
                  theme === 'cyberpunk' ? 'bg-[#FF007A] text-black font-extrabold border border-[#FF007A] hover:bg-[#FF3399] shadow-[0_0_20px_rgba(255,0,122,0.6)] rounded-xl' :
                  'bg-[#D6715A] text-white shadow-[4px_4px_12px_rgba(214,113,90,0.25)] hover:bg-[#C9624A] rounded-2xl'
                }`}
              >
                <span>=</span>
                <span className={`text-[8px] font-mono pointer-events-none absolute bottom-1 right-2 opacity-50`}>Enter</span>
              </motion.button>

            </div>
          </motion.div>
        </div>
      </div>

      {/* Slide-out Interactive History Drawer */}
      <AnimatePresence>
        {isHistoryOpen && (
          <>
            {/* Backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 backdrop-blur-xs"
            />
            
            {/* History panel chassis */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className={`fixed right-0 top-0 bottom-0 w-full max-w-sm z-50 p-6 flex flex-col justify-between border-l ${
                theme === 'neubrutalism' ? 'bg-white border-black border-l-[3px] text-black' :
                theme === 'retro' ? 'bg-[#FAF8F4] border-[#C5BFB6] text-[#4A4339]' :
                theme === 'cyberpunk' ? 'bg-[#09090D] border-zinc-800 text-zinc-300' :
                'bg-[#FAF6EF] border-[#E9E1D2] text-[#4F473E]'
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-zinc-800 mb-6">
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-neutral-500" />
                    <h2 className="font-header font-bold text-lg">Saved Computations</h2>
                  </div>
                  <button
                    onClick={() => {
                      playSound(400, 'sine', 0.04);
                      setIsHistoryOpen(false);
                    }}
                    className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* CSV Download & Clear logs */}
                {history.length > 0 && (
                  <div className="flex gap-2.5 mb-6">
                    <button
                      onClick={exportToCSV}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold cursor-pointer transition-all border ${
                        theme === 'neubrutalism' ? 'bg-white border-black text-black shadow-[2px_2px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none' :
                        theme === 'retro' ? 'bg-[#FAF8F5] border-[#C5BFB6] hover:bg-[#EFECE6] rounded-lg' :
                        theme === 'cyberpunk' ? 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-[#FF007A]' :
                        'bg-[#EFEBE4] text-[#70665B] rounded-xl border-transparent hover:bg-[#e3ded6]'
                      }`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export CSV</span>
                    </button>
                    <button
                      onClick={clearAllHistory}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-bold cursor-pointer transition-all border ${
                        theme === 'neubrutalism' ? 'bg-red-50 border-black text-red-600 shadow-[2px_2px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none' :
                        theme === 'retro' ? 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100 rounded-lg' :
                        theme === 'cyberpunk' ? 'bg-red-950/20 border-red-800/40 text-red-400 hover:bg-red-950/30' :
                        'bg-red-50 text-red-700 rounded-xl border-transparent hover:bg-red-100'
                      }`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Clear Logs</span>
                    </button>
                  </div>
                )}

                {/* History list container */}
                <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-230px)] pr-2 font-mono">
                  {history.length === 0 ? (
                    <div className="text-center py-16 text-sm opacity-40">
                      Empty history. Record calculations on the board.
                    </div>
                  ) : (
                    history.map(item => (
                      <div
                        key={item.id}
                        className={`p-3 border transition-colors flex flex-col justify-between ${
                          theme === 'neubrutalism' ? 'border-black bg-white hover:bg-neutral-50 shadow-[2.5px_2.5px_0px_#000]' :
                          theme === 'retro' ? 'border-[#C5BFB6] bg-[#FAF8F4] hover:bg-[#EFECE6] rounded-lg' :
                          theme === 'cyberpunk' ? 'border-zinc-800 bg-zinc-950/80 hover:bg-zinc-900/60 text-zinc-300' :
                          'border-[#E9E1D2] bg-[#FAF7F2] hover:bg-[#F2EAE0] rounded-xl'
                        }`}
                      >
                        {/* Label inline editor */}
                        <div className="flex items-center justify-between mb-2">
                          {editingLabelId === item.id ? (
                            <input
                              type="text"
                              value={editingLabelText}
                              onChange={(e) => setEditingLabelText(e.target.value)}
                              onBlur={() => handleSaveLabel(item.id)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveLabel(item.id);
                              }}
                              className={`text-xs px-2 py-0.5 w-full border font-sans font-semibold focus:outline-none ${
                                theme === 'neubrutalism' ? 'border-black bg-yellow-50' :
                                theme === 'cyberpunk' ? 'border-[#FF007A] bg-black text-[#00F0FF]' :
                                'border-neutral-350 bg-white rounded-md'
                              }`}
                              autoFocus
                              placeholder="Assign label..."
                            />
                          ) : (
                            <div 
                              onClick={() => handleStartEditLabel(item.id, item.label)}
                              className="text-[9px] uppercase font-bold tracking-wider cursor-pointer text-blue-600 hover:underline min-h-[14px]"
                            >
                              {item.label || "+ Add Label"}
                            </div>
                          )}
                          <span className="text-[9px] opacity-40 font-mono-numbers">
                            {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>

                        {/* Expression / Result buttons */}
                        <div className="flex flex-col gap-1">
                          <div 
                            onClick={() => {
                              playSound(800, 'sine', 0.04);
                              setInput(prev => prev + item.expression);
                              setIsHistoryOpen(false);
                            }}
                            className="text-right text-xs opacity-60 hover:opacity-100 cursor-pointer flex items-center justify-end gap-1"
                            title="Insert expression"
                          >
                            <span>{item.expression}</span>
                            <ChevronRight className="w-3 h-3 opacity-30" />
                          </div>
                          
                          <div 
                            onClick={() => {
                              playSound(800, 'sine', 0.04);
                              setInput(prev => prev + item.result);
                              setIsHistoryOpen(false);
                            }}
                            className="text-right text-base font-extrabold hover:text-blue-500 dark:hover:text-[#00F0FF] cursor-pointer flex items-center justify-end gap-1.5"
                            title="Insert result"
                          >
                            <span>{item.result}</span>
                            <CornerDownLeft className="w-3.5 h-3.5 opacity-30" />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Tips panel */}
              <div className="text-[10px] opacity-40 font-mono flex items-center gap-1.5 mt-4">
                <Info className="w-3 h-3 flex-shrink-0" />
                <span>Click formula or result to insert on display.</span>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
