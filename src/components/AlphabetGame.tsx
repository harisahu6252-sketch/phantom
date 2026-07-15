import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ALPHABET_DATA } from '../data';
import { AlphabetItem } from '../types';
import { playSound } from '../sound';
import { Volume2, ChevronLeft, ChevronRight, RotateCcw, Check, Sparkles } from 'lucide-react';

interface AlphabetGameProps {
  soundEnabled: boolean;
  language: 'en' | 'hi';
  onCorrectAnswer: () => void;
  triggerConfetti: () => void;
}

export default function AlphabetGame({
  soundEnabled,
  language,
  onCorrectAnswer,
  triggerConfetti,
}: AlphabetGameProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<AlphabetItem[]>([]);
  const [selectedOption, setSelectedOption] = useState<AlphabetItem | null>(null);
  const [shakingOptionId, setShakingOptionId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentItem = ALPHABET_DATA[currentIndex];

  // Generate 3 unique choices (1 correct, 2 distractors)
  useEffect(() => {
    const correct = currentItem;
    const distractors: AlphabetItem[] = [];
    const pool = ALPHABET_DATA.filter((item) => item.letter !== correct.letter);

    // Pick 2 random distractors
    while (distractors.length < 2 && pool.length > 0) {
      const randIdx = Math.floor(Math.random() * pool.length);
      const chosen = pool.splice(randIdx, 1)[0];
      if (!distractors.some((d) => d.letter === chosen.letter)) {
        distractors.push(chosen);
      }
    }

    // Shuffle options
    const shuffled = [correct, ...distractors].sort(() => Math.random() - 0.5);
    setOptions(shuffled);
    setSelectedOption(null);
    setIsCorrect(false);
  }, [currentIndex]);

  const handleOptionClick = (option: AlphabetItem) => {
    if (isCorrect) return; // Already solved

    setSelectedOption(option);
    
    if (option.letter === currentItem.letter) {
      // Correct!
      setIsCorrect(true);
      playSound.tada(soundEnabled);
      triggerConfetti();
      onCorrectAnswer();
    } else {
      // Incorrect
      playSound.incorrect(soundEnabled);
      setShakingOptionId(option.letter);
      setTimeout(() => {
        setShakingOptionId(null);
        setSelectedOption(null);
      }, 600);
    }
  };

  const handleNext = () => {
    playSound.boop(soundEnabled);
    setCurrentIndex((prev) => (prev + 1) % ALPHABET_DATA.length);
  };

  const handlePrev = () => {
    playSound.boop(soundEnabled);
    setCurrentIndex((prev) => (prev - 1 + ALPHABET_DATA.length) % ALPHABET_DATA.length);
  };

  const speakItem = () => {
    playSound.boop(soundEnabled);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = language === 'en'
        ? `${currentItem.letter} is for ${currentItem.word}`
        : `${currentItem.letter} यानी ${currentItem.hindiWord.split(' ')[0]}`;
      
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = language === 'en' ? 'en-US' : 'hi-IN';
      utterance.rate = 0.85; // slightly slower for kids
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-2 flex flex-col items-center">
      {/* Progress Bar & Exploration Indicator */}
      <div className="w-full max-w-md bg-white/50 rounded-full h-4 mb-6 p-0.5 border border-amber-200/50 relative overflow-hidden shadow-inner">
        <div 
          className="bg-gradient-to-r from-amber-400 to-amber-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / ALPHABET_DATA.length) * 100}%` }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-amber-900/80 uppercase tracking-widest">
          {currentIndex + 1} / {ALPHABET_DATA.length}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full items-stretch">
        
        {/* Left Side: The Large Interactive Target Letter */}
        <div id="target-letter-panel" className="md:col-span-5 bg-white rounded-3xl p-6 border-4 border-amber-300 shadow-xl flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-amber-50/50 to-white">
          <div className="absolute top-3 right-3">
            <button
              id="audio-speak-btn"
              onClick={speakItem}
              className="p-3 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-full border-2 border-amber-200 transition-transform active:scale-95 shadow-md"
              title="Listen"
            >
              <Volume2 className="w-6 h-6 animate-pulse" />
            </button>
          </div>

          <motion.div
            key={currentItem.letter}
            initial={{ scale: 0.3, rotate: -15, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', damping: 10, stiffness: 100 }}
            className="flex flex-col items-center"
          >
            {/* The giant kid-friendly letter */}
            <div className="text-9xl font-extrabold text-amber-500 drop-shadow-[0_8px_0_rgba(251,191,36,0.3)] tracking-tight">
              {currentItem.letter}
            </div>

            <div className="mt-4 text-center">
              <p className="text-xl font-bold text-slate-500 uppercase tracking-wider">
                {language === 'en' ? 'Which starts with' : 'इनमें से कौन सा शुरू होता है'}
              </p>
              <p className="text-4xl font-extrabold text-slate-700 mt-1">
                {currentItem.letter}?
              </p>
            </div>
          </motion.div>

          {/* Letter Index Slider Quick Jumper */}
          <div className="mt-8 flex gap-2 flex-wrap justify-center max-h-24 overflow-y-auto p-1 bg-amber-50/80 rounded-xl border border-amber-100">
            {ALPHABET_DATA.map((item, idx) => (
              <button
                key={item.letter}
                onClick={() => {
                  playSound.boop(soundEnabled);
                  setCurrentIndex(idx);
                }}
                className={`w-8 h-8 rounded-lg font-bold text-xs flex items-center justify-center transition-all ${
                  idx === currentIndex
                    ? 'bg-amber-400 text-white shadow-md scale-110'
                    : 'bg-white hover:bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                {item.letter}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Multiple Choices Matching Grid */}
        <div id="matching-cards-panel" className="md:col-span-7 flex flex-col justify-between gap-6">
          
          <div className="bg-white/40 backdrop-blur-sm rounded-3xl p-6 border-2 border-dashed border-amber-300/60 flex-1 flex flex-col justify-center">
            <h3 className="text-2xl font-black text-slate-700 mb-6 text-center">
              {language === 'en' ? 'Tap the correct matching card!' : 'सही कार्ड पर टैप करें!'}
            </h3>

            <div className="grid grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {options.map((option) => {
                  const isSelected = selectedOption?.letter === option.letter;
                  const isCurrentCorrect = option.letter === currentItem.letter;
                  const isShaking = shakingOptionId === option.letter;

                  return (
                    <motion.button
                      id={`option-${option.letter}`}
                      key={option.letter}
                      onClick={() => handleOptionClick(option)}
                      animate={
                        isShaking
                          ? { x: [-10, 10, -10, 10, 0] }
                          : isCorrect && isCurrentCorrect
                          ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }
                          : { scale: 1 }
                      }
                      transition={{ duration: isShaking ? 0.4 : 0.5 }}
                      disabled={isCorrect}
                      className={`aspect-square rounded-3xl border-4 p-4 flex flex-col items-center justify-center relative cursor-pointer shadow-lg transition-all ${
                        isCorrect && isCurrentCorrect
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-800 scale-105'
                          : option.color
                      }`}
                    >
                      {/* Big central emoji */}
                      <span className="text-6xl md:text-7xl mb-2 drop-shadow-md select-none transform hover:scale-115 transition-transform">
                        {option.emoji}
                      </span>

                      {/* Display name under the item only if it's solved or correct */}
                      <span className="text-sm font-black tracking-wide uppercase mt-1">
                        {language === 'en' ? option.word : option.hindiWord.split(' ')[0]}
                      </span>

                      {isCorrect && isCurrentCorrect && (
                        <div className="absolute -top-3 -right-3 bg-emerald-500 text-white p-1.5 rounded-full border-4 border-white shadow-md animate-bounce">
                          <Check className="w-4 h-4 stroke-[4px]" />
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* Success Banner Overlay when correctly matched */}
          <AnimatePresence>
            {isCorrect && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.9 }}
                className="bg-gradient-to-r from-emerald-400 to-teal-500 rounded-3xl p-6 text-white shadow-xl flex items-center gap-6 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-15">
                  <Sparkles className="w-32 h-32" />
                </div>

                <span className="text-6xl animate-bounce">{currentItem.emoji}</span>
                <div className="flex-1">
                  <div className="text-xs font-black uppercase tracking-widest text-emerald-100">
                    {language === 'en' ? 'Excellent Match!' : 'बहुत बढ़िया!'}
                  </div>
                  <h2 className="text-3xl font-black mt-1 leading-tight">
                    {currentItem.letter} is for {currentItem.word}!
                  </h2>
                  <p className="text-lg font-bold text-emerald-50 mt-1">
                    {currentItem.letter} से {currentItem.hindiWord}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls: Prev, Speak, Next */}
          <div className="flex items-center justify-between mt-2">
            <button
              id="alphabet-prev-btn"
              onClick={handlePrev}
              className="px-6 py-4 bg-white hover:bg-slate-50 text-slate-700 font-extrabold rounded-2xl border-3 border-slate-200 flex items-center gap-2 active:scale-95 shadow-md transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
              {language === 'en' ? 'Back' : 'पीछे'}
            </button>

            <button
              id="alphabet-speak-large-btn"
              onClick={speakItem}
              className="px-8 py-4 bg-amber-400 hover:bg-amber-500 text-amber-950 font-black rounded-2xl border-3 border-amber-300 flex items-center gap-3 active:scale-95 shadow-md transition-all cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              {language === 'en' ? 'Hear Sound' : 'आवाज़ सुनें'}
            </button>

            <button
              id="alphabet-next-btn"
              onClick={handleNext}
              className="px-6 py-4 bg-amber-100 hover:bg-amber-200 text-amber-800 font-extrabold rounded-2xl border-3 border-amber-300 flex items-center gap-2 active:scale-95 shadow-md transition-all cursor-pointer"
            >
              {language === 'en' ? 'Next' : 'आगे'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
