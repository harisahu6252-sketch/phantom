/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeScreen from './components/HomeScreen';
import AlphabetGame from './components/AlphabetGame';
import NumbersGame from './components/NumbersGame';
import Confetti from './components/Confetti';
import { GameMode } from './types';
import { playSound } from './sound';
import { Sparkles, HelpCircle } from 'lucide-react';

export default function App() {
  const [currentMode, setCurrentMode] = useState<GameMode>('home');
  const [score, setScore] = useState<number>(0);
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [confettiTrigger, setConfettiTrigger] = useState<number>(0);

  // Load scores and preferences from localStorage
  useEffect(() => {
    const savedScore = localStorage.getItem('alpha_ginti_score');
    if (savedScore) {
      setScore(parseInt(savedScore, 10));
    }
    const savedLang = localStorage.getItem('alpha_ginti_lang');
    if (savedLang === 'en' || savedLang === 'hi') {
      setLanguage(savedLang);
    }
    const savedSound = localStorage.getItem('alpha_ginti_sound');
    if (savedSound !== null) {
      setSoundEnabled(savedSound === 'true');
    }
  }, []);

  const handleCorrectAnswer = () => {
    setScore((prev) => {
      const nextScore = prev + 5; // earn 5 stars for correct match!
      localStorage.setItem('alpha_ginti_score', nextScore.toString());
      return nextScore;
    });
  };

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'hi' : 'en';
      localStorage.setItem('alpha_ginti_lang', next);
      return next;
    });
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      localStorage.setItem('alpha_ginti_sound', next.toString());
      return next;
    });
  };

  const triggerConfetti = () => {
    setConfettiTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-rose-50 to-amber-50 flex flex-col font-sans text-slate-800 selection:bg-rose-200">
      
      {/* Sparkle Confetti overlay */}
      <Confetti trigger={confettiTrigger} />

      {/* Global Branding Header */}
      <Header
        currentMode={currentMode}
        score={score}
        language={language}
        soundEnabled={soundEnabled}
        onNavigateHome={() => setCurrentMode('home')}
        onToggleLanguage={toggleLanguage}
        onToggleSound={toggleSound}
      />

      {/* Main Learning Game Board */}
      <main className="flex-1 flex flex-col items-center justify-center py-6">
        
        {currentMode === 'home' && (
          <HomeScreen
            score={score}
            language={language}
            soundEnabled={soundEnabled}
            onSelectMode={(mode) => setCurrentMode(mode)}
          />
        )}

        {currentMode === 'alphabet' && (
          <AlphabetGame
            soundEnabled={soundEnabled}
            language={language}
            onCorrectAnswer={handleCorrectAnswer}
            triggerConfetti={triggerConfetti}
          />
        )}

        {currentMode === 'numbers' && (
          <NumbersGame
            soundEnabled={soundEnabled}
            language={language}
            onCorrectAnswer={handleCorrectAnswer}
            triggerConfetti={triggerConfetti}
          />
        )}

      </main>

      {/* Playful footer instructions */}
      <footer className="w-full text-center py-4 text-xs font-bold text-slate-400 select-none">
        <div className="flex items-center justify-center gap-1">
          <span>🎈 {language === 'en' ? 'Happy Learning Adventure!' : 'सीखने की खुशहाल यात्रा!'} 🦁</span>
        </div>
      </footer>

    </div>
  );
}

