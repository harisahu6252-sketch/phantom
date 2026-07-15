import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NUMBERS_DATA, HUNGRY_ANIMALS } from '../data';
import { playSound } from '../sound';
import { NumberSubMode, NumberItem } from '../types';
import { ChevronLeft, ChevronRight, Star, Trophy, Sparkles } from 'lucide-react';

interface NumbersGameProps {
  soundEnabled: boolean;
  language: 'en' | 'hi';
  onCorrectAnswer: () => void;
  triggerConfetti: () => void;
}

interface Balloon {
  id: number;
  x: number; // percent left
  y: number; // percent from bottom
  color: string;
  size: number;
  speed: number;
  emoji: string;
}

const BALLOON_COLORS = [
  'bg-red-400 border-red-500 shadow-red-200',
  'bg-blue-400 border-blue-500 shadow-blue-200',
  'bg-green-400 border-green-500 shadow-green-200',
  'bg-yellow-400 border-yellow-500 shadow-yellow-200',
  'bg-pink-400 border-pink-500 shadow-pink-200',
  'bg-purple-400 border-purple-500 shadow-purple-200',
  'bg-orange-400 border-orange-500 shadow-orange-200',
  'bg-cyan-400 border-cyan-500 shadow-cyan-200',
];

const BALLOON_EMOJIS = ['🎈', '🎈', '🎈', '🧸', '🍭', '⭐', '🍀', '🐱', '🐶'];

export default function NumbersGame({
  soundEnabled,
  language,
  onCorrectAnswer,
  triggerConfetti,
}: NumbersGameProps) {
  const [subMode, setSubMode] = useState<NumberSubMode>('balloon-pop');
  const [targetNumber, setTargetNumber] = useState<number>(5); // Default target count is 5
  
  // Game state trackers
  const [balloonCount, setBalloonCount] = useState<number>(0);
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [animalsFed, setAnimalsFed] = useState<number>(0);
  const [selectedStarsAnswer, setSelectedStarsAnswer] = useState<number | null>(null);
  const [starCountAnswers, setStarCountAnswers] = useState<number[]>([]);
  const [countedStarIds, setCountedStarIds] = useState<number[]>([]);
  const [starsPositions, setStarsPositions] = useState<{ x: number; y: number }[]>([]);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [animalIndex, setAnimalIndex] = useState<number>(0);

  const activeAnimal = HUNGRY_ANIMALS[animalIndex];
  const activeNumberItem = NUMBERS_DATA.find((n) => n.value === targetNumber) || NUMBERS_DATA[4];

  // Map numbers to Hindi representation
  const hindiCountStrings = ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस'];
  const hindiDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'];

  // Initialize Balloon Pop Mode
  const resetBalloonGame = () => {
    setBalloonCount(0);
    setIsSuccess(false);
    
    // Spawn initial set of balloons
    const initialBalloons: Balloon[] = Array.from({ length: 12 }).map((_, idx) => ({
      id: idx,
      x: Math.random() * 85 + 5,
      y: -10 - Math.random() * 100, // staggered below viewport
      color: BALLOON_COLORS[idx % BALLOON_COLORS.length],
      size: Math.random() * 20 + 85, // balloon sizes
      speed: Math.random() * 1.5 + 0.8,
      emoji: BALLOON_EMOJIS[Math.floor(Math.random() * BALLOON_EMOJIS.length)],
    }));
    setBalloons(initialBalloons);
  };

  // Initialize Feed the Animal Mode
  const resetAnimalGame = () => {
    setAnimalsFed(0);
    setIsSuccess(false);
  };

  // Initialize Count Stars Mode
  const resetStarsGame = () => {
    setSelectedStarsAnswer(null);
    setCountedStarIds([]);
    setIsSuccess(false);

    // Generate random star coordinates that look well spaced
    const count = targetNumber;
    const positions: { x: number; y: number }[] = [];
    for (let i = 0; i < count; i++) {
      positions.push({
        x: 10 + Math.random() * 80, // spread percent wide
        y: 15 + Math.random() * 60, // spread percent high
      });
    }
    setStarsPositions(positions);

    // Create 3 answer options: 1 correct, 2 distractors
    const choices = new Set<number>();
    choices.add(count);
    while (choices.size < 3) {
      const distractor = Math.floor(Math.random() * 10) + 1;
      choices.add(distractor);
    }
    setStarCountAnswers(Array.from(choices).sort((a, b) => a - b));
  };

  // Run initializers whenever state shifts
  useEffect(() => {
    if (subMode === 'balloon-pop') {
      resetBalloonGame();
    } else if (subMode === 'feed-animal') {
      resetAnimalGame();
    } else if (subMode === 'count-stars') {
      resetStarsGame();
    }
  }, [subMode, targetNumber, animalIndex]);

  // Balloon Physics Engine (requestAnimationFrame loop)
  useEffect(() => {
    if (subMode !== 'balloon-pop' || isSuccess) return;

    let active = true;
    const updatePhysics = () => {
      if (!active) return;
      setBalloons((prevBalloons) =>
        prevBalloons.map((b) => {
          let nextY = b.y + b.speed;
          if (nextY > 115) {
            // Respawn balloon at bottom
            return {
              ...b,
              y: -15,
              x: Math.random() * 85 + 5,
              speed: Math.random() * 1.2 + 0.8,
            };
          }
          return { ...b, y: nextY };
        })
      );
      requestAnimationFrame(updatePhysics);
    };

    const frameId = requestAnimationFrame(updatePhysics);
    return () => {
      active = false;
      cancelAnimationFrame(frameId);
    };
  }, [subMode, isSuccess]);

  // Handle Balloon Click / Pop
  const handlePopBalloon = (id: number) => {
    if (isSuccess) return;
    
    playSound.pop(soundEnabled);
    setBalloonCount((prev) => {
      const next = prev + 1;
      if (next >= targetNumber) {
        setIsSuccess(true);
        playSound.tada(soundEnabled);
        triggerConfetti();
        onCorrectAnswer();
      }
      return next;
    });

    // Respawn the popped balloon back at the bottom
    setBalloons((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              y: -15,
              x: Math.random() * 85 + 5,
              speed: Math.random() * 1.5 + 0.8,
            }
          : b
      )
    );
  };

  // Handle Feeding Animal
  const handleFeedItem = () => {
    if (animalsFed >= targetNumber || isSuccess) return;

    playSound.munch(soundEnabled);
    const nextFed = animalsFed + 1;
    setAnimalsFed(nextFed);

    if (nextFed >= targetNumber) {
      setTimeout(() => {
        setIsSuccess(true);
        playSound.tada(soundEnabled);
        triggerConfetti();
        onCorrectAnswer();
      }, 400);
    }
  };

  // Handle Star Tap
  const handleStarTap = (idx: number) => {
    if (countedStarIds.includes(idx)) return;
    playSound.boop(soundEnabled);
    setCountedStarIds((prev) => [...prev, idx]);
  };

  // Handle Stars Option Selection
  const handleStarsAnswerSelection = (value: number) => {
    if (isSuccess) return;

    setSelectedStarsAnswer(value);
    if (value === targetNumber) {
      setIsSuccess(true);
      playSound.tada(soundEnabled);
      triggerConfetti();
      onCorrectAnswer();
    } else {
      playSound.incorrect(soundEnabled);
      setTimeout(() => {
        setSelectedStarsAnswer(null);
      }, 1000);
    }
  };

  // Text-To-Speech for Counts
  const speakCount = () => {
    playSound.boop(soundEnabled);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = language === 'en'
        ? `Let us count ${targetNumber}. ${activeNumberItem.word}!`
        : `आइए गिनें ${targetNumber}. ${hindiCountStrings[targetNumber]}!`;
      
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = language === 'en' ? 'en-US' : 'hi-IN';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-2 flex flex-col items-center">
      
      {/* Upper Mode and Number Selection panel */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 mb-6 bg-white/70 backdrop-blur-sm p-4 rounded-3xl border-2 border-amber-200/60 shadow-md">
        
        {/* Number Selector Carousel */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-slate-500 uppercase tracking-wider block">
            {language === 'en' ? 'Target:' : 'संख्या:'}
          </span>
          <div className="flex items-center gap-1.5 bg-amber-50 p-1.5 rounded-2xl border border-amber-200">
            {NUMBERS_DATA.map((n) => (
              <button
                key={n.value}
                onClick={() => {
                  playSound.boop(soundEnabled);
                  setTargetNumber(n.value);
                }}
                className={`w-9 h-9 rounded-xl font-black text-sm flex items-center justify-center transition-all cursor-pointer ${
                  n.value === targetNumber
                    ? 'bg-amber-400 text-white shadow-md scale-110'
                    : 'bg-white hover:bg-amber-100 text-amber-800'
                }`}
              >
                {language === 'en' ? n.value : hindiDigits[n.value]}
              </button>
            ))}
          </div>
        </div>

        {/* Sub Game Mode Selection Tabs */}
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          <button
            onClick={() => {
              playSound.boop(soundEnabled);
              setSubMode('balloon-pop');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              subMode === 'balloon-pop'
                ? 'bg-amber-400 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            🎈 {language === 'en' ? 'Balloon Pop' : 'गुब्बारे फोड़ो'}
          </button>
          <button
            onClick={() => {
              playSound.boop(soundEnabled);
              setSubMode('feed-animal');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              subMode === 'feed-animal'
                ? 'bg-amber-400 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            🦁 {language === 'en' ? 'Feed Animal' : 'जानवर को खिलाओ'}
          </button>
          <button
            onClick={() => {
              playSound.boop(soundEnabled);
              setSubMode('count-stars');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              subMode === 'count-stars'
                ? 'bg-amber-400 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200/60'
            }`}
          >
            ⭐ {language === 'en' ? 'Count Stars' : 'तारे गिनें'}
          </button>
        </div>
      </div>

      {/* Main Game Stage Frame */}
      <div className="w-full relative min-h-[460px] max-h-[500px] bg-sky-50 rounded-3xl border-4 border-amber-300 shadow-xl overflow-hidden flex flex-col justify-between">
        
        {/* Floating Clouds Background Decorations */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-radial from-transparent to-sky-100">
          <div className="absolute top-10 left-12 text-5xl">☁️</div>
          <div className="absolute top-24 right-20 text-4xl">☁️</div>
          <div className="absolute top-8 right-1/3 text-6xl">☁️</div>
        </div>

        {/* Level Banner / Goal Heading */}
        <div className="p-4 text-center bg-white/60 backdrop-blur-xs border-b-2 border-amber-200/60 flex items-center justify-between px-6 z-10">
          <div className="flex-1">
            <h3 className="text-3xl font-black text-slate-800">
              {subMode === 'balloon-pop' && (
                <>
                  {language === 'en' ? `Pop ${targetNumber} Balloons!` : `${hindiCountStrings[targetNumber]} गुब्बारे फोड़ें!`}
                </>
              )}
              {subMode === 'feed-animal' && (
                <>
                  {language === 'en'
                    ? `Feed ${targetNumber} ${activeAnimal.englishFood} to ${activeAnimal.name}!`
                    : `${activeAnimal.name} को ${hindiCountStrings[targetNumber]} ${activeAnimal.hindiFood} खिलाएं!`}
                </>
              )}
              {subMode === 'count-stars' && (
                <>
                  {language === 'en' ? 'How many stars are shining?' : 'आसमान में कितने तारे चमक रहे हैं?'}
                </>
              )}
            </h3>
            <p className="text-sm font-bold text-amber-600 mt-0.5">
              {targetNumber} = {activeNumberItem.word} / {activeNumberItem.hindiWord}
            </p>
          </div>

          <button
            onClick={speakCount}
            className="p-2.5 bg-amber-100 hover:bg-amber-200 text-amber-700 border border-amber-200 rounded-full transition-transform active:scale-90"
            title="Listen count"
          >
            <Star className="w-5 h-5 fill-amber-500 text-amber-600" />
          </button>
        </div>

        {/* --- GAME VIEWS --- */}

        <div className="flex-1 relative overflow-hidden flex items-center justify-center p-4">

          {/* 1. Balloon Pop Arena */}
          {subMode === 'balloon-pop' && (
            <div className="absolute inset-0 select-none">
              <AnimatePresence>
                {balloons.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => handlePopBalloon(b.id)}
                    className="absolute cursor-pointer group pointer-events-auto transition-transform active:scale-90"
                    style={{
                      left: `${b.x}%`,
                      bottom: `${b.y}%`,
                      width: `${b.size}px`,
                      height: `${b.size * 1.3}px`,
                    }}
                  >
                    {/* Balloon Body shape */}
                    <div className={`w-full h-4/5 rounded-full border-3 flex items-center justify-center text-4xl relative ${b.color} shadow-lg`}>
                      {b.emoji}
                      {/* Highlight reflection */}
                      <div className="absolute top-2 left-3 w-4 h-8 bg-white/40 rounded-full rotate-15" />
                    </div>
                    {/* Balloon string */}
                    <div className="w-0.5 h-1/5 bg-slate-400 mx-auto" />
                  </button>
                ))}
              </AnimatePresence>

              {/* Progress Count overlay for Balloons */}
              <div className="absolute top-4 left-4 bg-amber-400/90 text-white font-black py-2 px-5 rounded-2xl border-2 border-white shadow-md text-lg z-10 flex items-center gap-2">
                🎈 {balloonCount} / {targetNumber}
              </div>
            </div>
          )}

          {/* 2. Feed the Animal Arena */}
          {subMode === 'feed-animal' && (
            <div className="w-full max-w-lg flex flex-col items-center justify-between h-full gap-4 relative">
              
              {/* Cycle through other animals */}
              <button
                onClick={() => {
                  playSound.boop(soundEnabled);
                  setAnimalIndex((prev) => (prev + 1) % HUNGRY_ANIMALS.length);
                }}
                className="absolute top-0 right-0 bg-white/80 hover:bg-white text-xs font-black py-1.5 px-3 rounded-xl border border-slate-200 shadow-xs z-10 cursor-pointer"
              >
                🔄 {language === 'en' ? 'Change Animal' : 'जानवर बदलें'}
              </button>

              {/* The big cute animal */}
              <div className="flex flex-col items-center mt-2 relative">
                {/* Animal Body with interactive open mouth animation */}
                <motion.div
                  animate={
                    animalsFed > 0 && animalsFed < targetNumber
                      ? { scale: [1, 1.08, 1] }
                      : { scale: 1 }
                  }
                  className={`text-9xl relative select-none filter drop-shadow-xl ${
                    animalsFed >= targetNumber ? 'animate-bounce' : ''
                  }`}
                >
                  {activeAnimal.emoji}
                  {/* Mouth open chewing state indicators */}
                  <div className="absolute bottom-1 right-1/2 translate-x-1/2 text-2xl">
                    {animalsFed < targetNumber ? '😮' : '😋'}
                  </div>
                </motion.div>

                {/* Bubble speech */}
                <div className="bg-white px-4 py-2 rounded-2xl shadow-md border border-slate-100 text-xs font-extrabold text-slate-700 text-center max-w-[200px] mt-2 relative">
                  {animalsFed >= targetNumber ? (
                    <span className="text-emerald-600">
                      {language === 'en' ? 'Thank you! Yum!' : 'धन्यवाद! मज़ा आया!'}
                    </span>
                  ) : (
                    <span>
                      {language === 'en'
                        ? `Give me ${targetNumber - animalsFed} ${activeAnimal.englishFood}!`
                        : `मुझे और ${targetNumber - animalsFed} ${activeAnimal.hindiFood} चाहिए!`}
                    </span>
                  )}
                  {/* Speech triangle */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-8 border-transparent border-b-white" />
                </div>
              </div>

              {/* Food Bowl items to feed */}
              <div className="w-full bg-white/50 backdrop-blur-xs border-2 border-amber-200/40 rounded-3xl p-4 flex flex-wrap justify-center gap-3">
                {Array.from({ length: targetNumber }).map((_, idx) => {
                  const isEaten = idx < animalsFed;

                  return (
                    <motion.button
                      key={idx}
                      disabled={isEaten || isSuccess}
                      onClick={handleFeedItem}
                      animate={isEaten ? { scale: 0, opacity: 0, y: -80 } : { scale: 1, opacity: 1 }}
                      transition={{ duration: 0.35 }}
                      className={`text-4xl p-3 bg-white hover:bg-amber-50 rounded-2xl border-2 border-slate-100 shadow-sm transition-transform active:scale-95 cursor-pointer flex items-center justify-center ${
                        isEaten ? 'pointer-events-none' : ''
                      }`}
                    >
                      {activeAnimal.food}
                    </motion.button>
                  );
                })}
              </div>

              {/* Feed Progress Tracker bar */}
              <div className="absolute top-0 left-0 bg-amber-400 text-white font-black py-2 px-4 rounded-2xl border-2 border-white shadow-md text-sm z-10">
                🍽️ {animalsFed} / {targetNumber}
              </div>
            </div>
          )}

          {/* 3. Count Stars Arena */}
          {subMode === 'count-stars' && (
            <div className="absolute inset-0 bg-slate-900 flex flex-col justify-between p-4">
              
              {/* Sky Box containing floating stars */}
              <div className="flex-1 relative rounded-2xl border-2 border-dashed border-sky-800/80 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
                {starsPositions.map((pos, idx) => {
                  const isCounted = countedStarIds.includes(idx);
                  const orderNumber = countedStarIds.indexOf(idx) + 1;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleStarTap(idx)}
                      className="absolute p-2 transition-transform active:scale-90 group pointer-events-auto cursor-pointer"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                    >
                      <div className="relative flex items-center justify-center">
                        <Star
                          className={`w-12 h-12 transition-all ${
                            isCounted
                              ? 'fill-yellow-400 text-yellow-500 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)] scale-110'
                              : 'text-slate-600 hover:text-slate-400 animate-pulse'
                          }`}
                        />
                        {isCounted && (
                          <span className="absolute text-slate-950 font-black text-xs select-none pointer-events-none bg-white rounded-full w-5 h-5 border border-yellow-500 flex items-center justify-center -top-1 -right-1 shadow-xs">
                            {language === 'en' ? orderNumber : hindiDigits[orderNumber]}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Counting instructions overlay */}
              <p className="text-slate-400 font-bold text-center text-xs my-2.5">
                💡 {language === 'en' ? 'Tap each star to count them 1 by 1!' : '१-२-३ गिनने के लिए सभी तारों को छुएं!'}
              </p>

              {/* Multi-choice Answer Balloons */}
              <div className="flex justify-center gap-6 items-center">
                {starCountAnswers.map((val) => {
                  const isChoiceCorrect = val === targetNumber;
                  const isSelected = selectedStarsAnswer === val;

                  return (
                    <button
                      key={val}
                      onClick={() => handleStarsAnswerSelection(val)}
                      disabled={isSuccess}
                      className={`relative w-16 h-20 rounded-full border-3 font-black text-xl flex flex-col items-center justify-center shadow-md cursor-pointer transition-transform active:scale-95 ${
                        isSuccess && isChoiceCorrect
                          ? 'bg-emerald-400 border-emerald-500 text-white scale-110'
                          : isSelected && !isChoiceCorrect
                          ? 'bg-red-400 border-red-500 text-white animate-shake'
                          : 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-900'
                      }`}
                    >
                      <span className="relative z-10 leading-none">
                        {language === 'en' ? val : hindiDigits[val]}
                      </span>
                      {/* balloon knot */}
                      <div className="w-2 h-2 bg-current rotate-45 absolute bottom-0 translate-y-1" />
                    </button>
                  );
                })}
              </div>

            </div>
          )}

        </div>

        {/* --- Success Screen Overlay when Submode is Cleared --- */}
        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 bg-emerald-500/95 backdrop-blur-xs flex flex-col items-center justify-center text-white p-8 text-center z-20"
            >
              <motion.div
                initial={{ rotate: -15, scale: 0.3 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', damping: 8 }}
                className="bg-white text-emerald-500 p-6 rounded-full shadow-2xl mb-6 relative"
              >
                <Trophy className="w-20 h-20 fill-yellow-400 text-yellow-500 animate-bounce" />
                <Sparkles className="w-10 h-10 absolute -top-2 -right-2 text-amber-400 animate-pulse" />
              </motion.div>

              <h2 className="text-4xl font-black mb-2 tracking-tight">
                {language === 'en' ? 'Fantastic Counting!' : 'बहुत बढ़िया गिनती!'}
              </h2>
              <p className="text-xl font-bold text-emerald-100 max-w-md">
                {language === 'en'
                  ? `You successfully counted ${targetNumber} ${activeNumberItem.word}!`
                  : `आपने ${targetNumber} (${hindiCountStrings[targetNumber]}) पूरे गिन लिए!`}
              </p>

              {/* Progress slider shortcut actions */}
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => {
                    playSound.boop(soundEnabled);
                    const nextNum = (targetNumber % 10) + 1;
                    setTargetNumber(nextNum);
                  }}
                  className="px-6 py-3.5 bg-white hover:bg-amber-50 text-emerald-700 font-black rounded-2xl shadow-lg border-2 border-emerald-400 cursor-pointer active:scale-95 transition-all text-sm"
                >
                  🚀 {language === 'en' ? 'Next Number!' : 'अगली संख्या!'}
                </button>
                <button
                  onClick={() => {
                    playSound.boop(soundEnabled);
                    if (subMode === 'balloon-pop') resetBalloonGame();
                    else if (subMode === 'feed-animal') resetAnimalGame();
                    else resetStarsGame();
                  }}
                  className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl shadow-lg border-2 border-emerald-400 cursor-pointer active:scale-95 transition-all text-sm"
                >
                  🔄 {language === 'en' ? 'Play Again' : 'फिर से खेलें'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
