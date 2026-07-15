export type GameMode = 'home' | 'alphabet' | 'numbers';

export interface AlphabetItem {
  letter: string;
  word: string;
  emoji: string;
  color: string; // Tailwind background color class
  hindiLetter: string;
  hindiWord: string;
}

export interface NumberItem {
  value: number;
  word: string;
  hindiWord: string;
  emoji: string;
  color: string;
}

export type NumberSubMode = 'balloon-pop' | 'feed-animal' | 'count-stars';

export interface GameState {
  currentMode: GameMode;
  subMode: NumberSubMode;
  score: number;
  language: 'en' | 'hi'; // English vs Hindi/Urdu Ginti
  soundEnabled: boolean;
}
