import { Volume2, VolumeX, Star, Home, Languages } from 'lucide-react';
import { GameMode } from '../types';
import { playSound } from '../sound';

interface HeaderProps {
  currentMode: GameMode;
  score: number;
  language: 'en' | 'hi';
  soundEnabled: boolean;
  onNavigateHome: () => void;
  onToggleLanguage: () => void;
  onToggleSound: () => void;
}

export default function Header({
  currentMode,
  score,
  language,
  soundEnabled,
  onNavigateHome,
  onToggleLanguage,
  onToggleSound,
}: HeaderProps) {
  
  const handleHomeClick = () => {
    playSound.boop(soundEnabled);
    onNavigateHome();
  };

  const handleLangToggle = () => {
    playSound.boop(soundEnabled);
    onToggleLanguage();
  };

  const handleSoundToggle = () => {
    // Play a boop right before toggling off, or right as we turn it on
    if (!soundEnabled) {
      playSound.boop(true);
    }
    onToggleSound();
  };

  return (
    <header className="w-full bg-white/80 backdrop-blur-md border-b-4 border-amber-200 py-3 px-6 shadow-sm z-30 sticky top-0">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left Side: Logo & Name */}
        <div 
          onClick={handleHomeClick}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="text-3xl animate-bounce select-none">
            🅰️🎈
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-800 font-sans select-none flex items-center">
            <span className="text-amber-500 group-hover:text-amber-400 transition-colors">Alpha</span>
            <span className="text-rose-500 font-extrabold mx-1">-</span>
            <span className="text-cyan-500 group-hover:text-cyan-400 transition-colors">Ginti</span>
          </h1>
        </div>

        {/* Center/Right controls: Score & Actions */}
        <div className="flex items-center gap-3">
          
          {/* Stars Collected Indicator */}
          <div className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200 px-3 py-1.5 rounded-full shadow-xs">
            <Star className="w-5 h-5 fill-amber-400 text-amber-500 animate-pulse" />
            <span className="text-sm font-black text-amber-900 select-none">
              {language === 'en' ? 'Stars:' : 'तारे:'} <span className="text-base text-rose-500">{score}</span>
            </span>
          </div>

          {/* Language Toggle Button */}
          <button
            onClick={handleLangToggle}
            className="p-2 bg-white hover:bg-slate-50 border-2 border-slate-200 hover:border-amber-300 text-slate-700 font-bold rounded-full transition-all active:scale-90 flex items-center gap-1 shadow-xs cursor-pointer"
            title={language === 'en' ? 'Change to Hindi' : 'अंग्रेजी में बदलें'}
          >
            <Languages className="w-4 h-4 text-cyan-600" />
            <span className="text-xs font-black px-1">
              {language === 'en' ? 'EN' : 'हिंदी'}
            </span>
          </button>

          {/* Sound Toggle Button */}
          <button
            onClick={handleSoundToggle}
            className={`p-2 border-2 rounded-full transition-all active:scale-90 shadow-xs cursor-pointer ${
              soundEnabled
                ? 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-700'
                : 'bg-slate-100 hover:bg-slate-200 border-slate-300 text-slate-500'
            }`}
            title={soundEnabled ? 'Mute' : 'Unmute'}
          >
            {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          {/* Home Button */}
          {currentMode !== 'home' && (
            <button
              onClick={handleHomeClick}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-full transition-all active:scale-90 shadow-md cursor-pointer"
              title="Home"
            >
              <Home className="w-5 h-5" />
            </button>
          )}

        </div>

      </div>
    </header>
  );
}
