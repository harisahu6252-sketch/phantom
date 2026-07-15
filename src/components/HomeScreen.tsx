import { motion } from 'motion/react';
import { playSound } from '../sound';
import { GameMode } from '../types';
import { Sparkles, Trophy, Star } from 'lucide-react';

interface HomeScreenProps {
  score: number;
  language: 'en' | 'hi';
  soundEnabled: boolean;
  onSelectMode: (mode: GameMode) => void;
}

export default function HomeScreen({
  score,
  language,
  soundEnabled,
  onSelectMode,
}: HomeScreenProps) {
  
  const handleSelect = (mode: GameMode) => {
    playSound.boop(soundEnabled);
    onSelectMode(mode);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center justify-center">
      
      {/* Hero Welcome banner with a bouncy logo */}
      <div className="text-center mb-12 select-none">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="inline-block relative"
        >
          <span className="text-7xl md:text-8xl block mb-2 filter drop-shadow-md">
            🦁🎈🎨
          </span>
          <div className="absolute -top-4 -right-4 text-3xl animate-pulse">⭐</div>
          <div className="absolute -bottom-2 -left-4 text-3xl animate-pulse delay-500">✨</div>
        </motion.div>

        <h1 className="text-5xl md:text-6xl font-black text-slate-800 tracking-tight mt-6 leading-tight font-sans">
          {language === 'en' ? 'Welcome to' : 'आपका स्वागत है'}{' '}
          <span className="text-amber-500 block sm:inline">Alpha-Ginti</span>{' '}
          <span className="text-rose-500 block sm:inline">Adventure!</span>
        </h1>
        
        <p className="text-lg md:text-xl font-bold text-slate-500 mt-3 max-w-xl mx-auto">
          {language === 'en' 
            ? 'Play games, pop balloons, and learn letters & counting!' 
            : 'खेलें, गुब्बारे फोड़ें, और वर्णमाला और गिनती सीखें!'}
        </p>
      </div>

      {/* Play Mode Selection Cards (ABCs vs Numbers) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Card 1: Alphabet Mode */}
        <motion.div
          id="card-abc-adventure"
          whileHover={{ scale: 1.03, y: -5 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white rounded-3xl border-4 border-amber-300 p-8 shadow-xl flex flex-col justify-between items-center text-center relative overflow-hidden bg-gradient-to-b from-amber-50/50 to-white group cursor-pointer"
          onClick={() => handleSelect('alphabet')}
        >
          {/* Top visual corner badge */}
          <div className="absolute -top-6 -right-6 bg-amber-400 w-16 h-16 rounded-full rotate-45 opacity-20" />

          <div className="flex flex-col items-center">
            {/* Massive visual display */}
            <div className="w-32 h-32 bg-amber-100 rounded-3xl border-3 border-amber-200 flex items-center justify-center text-6xl shadow-md group-hover:rotate-6 transition-transform">
              🅰️🐻
            </div>

            <h2 className="text-3xl font-black text-slate-800 mt-6 tracking-tight">
              {language === 'en' ? 'Play with ABCs' : 'ABCs वर्णमाला'}
            </h2>
            <p className="text-sm font-bold text-slate-500 mt-2 max-w-xs">
              {language === 'en'
                ? 'Explore letters from A to Z, discover matching animals, and speak names!'
                : 'A से Z तक अक्षरों को जानें, जानवरों के नाम पहचानें और आवाज़ें सुनें!'}
            </p>
          </div>

          <button
            id="play-abc-btn"
            className="mt-8 px-8 py-4 bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-lg rounded-2xl border-3 border-amber-300 shadow-md group-hover:scale-105 active:scale-95 transition-all w-full cursor-pointer"
          >
            🚀 {language === 'en' ? "Let's Play ABCs!" : 'वर्णमाला खेलें!'}
          </button>
        </motion.div>

        {/* Card 2: Numbers/Ginti Mode */}
        <motion.div
          id="card-ginti-adventure"
          whileHover={{ scale: 1.03, y: -5 }}
          whileTap={{ scale: 0.98 }}
          className="bg-white rounded-3xl border-4 border-cyan-300 p-8 shadow-xl flex flex-col justify-between items-center text-center relative overflow-hidden bg-gradient-to-b from-cyan-50/50 to-white group cursor-pointer"
          onClick={() => handleSelect('numbers')}
        >
          {/* Top visual corner badge */}
          <div className="absolute -top-6 -right-6 bg-cyan-400 w-16 h-16 rounded-full rotate-45 opacity-20" />

          <div className="flex flex-col items-center">
            {/* Massive visual display */}
            <div className="w-32 h-32 bg-cyan-100 rounded-3xl border-3 border-cyan-200 flex items-center justify-center text-6xl shadow-md group-hover:-rotate-6 transition-transform">
              🔢🎈
            </div>

            <h2 className="text-3xl font-black text-slate-800 mt-6 tracking-tight">
              {language === 'en' ? 'Play with Numbers' : 'गिनती Ginti'}
            </h2>
            <p className="text-sm font-bold text-slate-500 mt-2 max-w-xs">
              {language === 'en'
                ? 'Pop floating balloons, feed tasty treats to cute animals, and count stars!'
                : 'गुब्बारे फोड़ें, भूखे जानवरों को मनपसंद फल खिलाएं और चमकीले तारे गिनें!'}
            </p>
          </div>

          <button
            id="play-numbers-btn"
            className="mt-8 px-8 py-4 bg-cyan-400 hover:bg-cyan-500 text-cyan-950 font-black text-lg rounded-2xl border-3 border-cyan-300 shadow-md group-hover:scale-105 active:scale-95 transition-all w-full cursor-pointer"
          >
            🚀 {language === 'en' ? "Let's Play Counting!" : 'गिनती शुरू करें!'}
          </button>
        </motion.div>

      </div>

      {/* Score and Stats block */}
      {score > 0 && (
        <div className="mt-12 bg-white/60 border border-slate-200 rounded-3xl p-6 flex items-center gap-4 shadow-sm">
          <div className="p-3 bg-yellow-100 rounded-full">
            <Trophy className="w-8 h-8 fill-yellow-400 text-yellow-500" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">
              {language === 'en' ? 'Your Achievement' : 'आपकी उपलब्धि'}
            </h3>
            <p className="text-xl font-black text-slate-700 mt-0.5 flex items-center gap-1">
              {language === 'en' ? 'You collected' : 'आपने कलेक्ट किए'}{' '}
              <span className="text-amber-600 font-extrabold">{score}</span>{' '}
              {language === 'en' ? 'Star rewards!' : 'चमकदार तारे!'}
              <Star className="w-5 h-5 fill-amber-400 text-amber-500 inline" />
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
