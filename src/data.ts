import { AlphabetItem, NumberItem } from './types';

export const ALPHABET_DATA: AlphabetItem[] = [
  { letter: 'A', word: 'Apple', emoji: '🍎', color: 'bg-rose-100 hover:bg-rose-200 text-rose-600 border-rose-300', hindiLetter: 'अ', hindiWord: 'सेब (Seb)' },
  { letter: 'B', word: 'Bear', emoji: '🐻', color: 'bg-amber-100 hover:bg-amber-200 text-amber-700 border-amber-300', hindiLetter: 'ब', hindiWord: 'भालू (Bhalu)' },
  { letter: 'C', word: 'Cat', emoji: '🐱', color: 'bg-orange-100 hover:bg-orange-200 text-orange-600 border-orange-300', hindiLetter: 'बि', hindiWord: 'बिल्ली (Billi)' },
  { letter: 'D', word: 'Dog', emoji: '🐶', color: 'bg-yellow-100 hover:bg-yellow-200 text-yellow-700 border-yellow-300', hindiLetter: 'कु', hindiWord: 'कुत्ता (Kutta)' },
  { letter: 'E', word: 'Elephant', emoji: '🐘', color: 'bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-300', hindiLetter: 'हा', hindiWord: 'हाथी (Haathi)' },
  { letter: 'F', word: 'Fish', emoji: '🐟', color: 'bg-cyan-100 hover:bg-cyan-200 text-cyan-600 border-cyan-300', hindiLetter: 'म', hindiWord: 'मछली (Machhli)' },
  { letter: 'G', word: 'Grapes', emoji: '🍇', color: 'bg-purple-100 hover:bg-purple-200 text-purple-600 border-purple-300', hindiLetter: 'अं', hindiWord: 'अंगूर (Angoor)' },
  { letter: 'H', word: 'Horse', emoji: '🐴', color: 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-200', hindiLetter: 'घो', hindiWord: 'घोड़ा (Ghoda)' },
  { letter: 'I', word: 'Ice Cream', emoji: '🍦', color: 'bg-pink-100 hover:bg-pink-200 text-pink-500 border-pink-300', hindiLetter: 'कु', hindiWord: 'कुल्फी (Kulfi)' },
  { letter: 'J', word: 'Joker', emoji: '🃏', color: 'bg-violet-100 hover:bg-violet-200 text-violet-600 border-violet-300', hindiLetter: 'जो', hindiWord: 'जोकर (Joker)' },
  { letter: 'K', word: 'Kite', emoji: '🪁', color: 'bg-sky-100 hover:bg-sky-200 text-sky-500 border-sky-300', hindiLetter: 'प', hindiWord: 'पतंग (Patang)' },
  { letter: 'L', word: 'Lion', emoji: '🦁', color: 'bg-yellow-50 hover:bg-yellow-100 text-yellow-800 border-yellow-200', hindiLetter: 'शे', hindiWord: 'शेर (Sher)' },
  { letter: 'M', word: 'Monkey', emoji: '🐵', color: 'bg-amber-100 hover:bg-amber-150 text-amber-800 border-amber-300', hindiLetter: 'बं', hindiWord: 'बंदर (Bandar)' },
  { letter: 'N', word: 'Nest', emoji: '🪺', color: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border-emerald-200', hindiLetter: 'घो', hindiWord: 'घोंसला (Ghonsla)' },
  { letter: 'O', word: 'Owl', emoji: '🦉', color: 'bg-indigo-100 hover:bg-indigo-200 text-indigo-600 border-indigo-300', hindiLetter: 'उ', hindiWord: 'उल्लू (Ullu)' },
  { letter: 'P', word: 'Peacock', emoji: '🦚', color: 'bg-teal-100 hover:bg-teal-200 text-teal-600 border-teal-300', hindiLetter: 'मो', hindiWord: 'मोर (Mor)' },
  { letter: 'Q', word: 'Queen', emoji: '👸', color: 'bg-purple-100 hover:bg-purple-150 text-purple-700 border-purple-300', hindiLetter: 'रा', hindiWord: 'रानी (Rani)' },
  { letter: 'R', word: 'Rabbit', emoji: '🐰', color: 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600 border-neutral-300', hindiLetter: 'ख', hindiWord: 'खरगोश (Khargosh)' },
  { letter: 'S', word: 'Sun', emoji: '☀️', color: 'bg-amber-100 hover:bg-amber-200 text-amber-600 border-amber-300', hindiLetter: 'सू', hindiWord: 'सूरज (Sooraj)' },
  { letter: 'T', word: 'Tiger', emoji: '🐯', color: 'bg-orange-100 hover:bg-orange-200 text-orange-700 border-orange-300', hindiLetter: 'बा', hindiWord: 'बाघ (Baagh)' },
  { letter: 'U', word: 'Umbrella', emoji: '☂️', color: 'bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-600 border-fuchsia-300', hindiLetter: 'छा', hindiWord: 'छाता (Chhaata)' },
  { letter: 'V', word: 'Violin', emoji: '🎻', color: 'bg-red-50 hover:bg-red-100 text-red-700 border-red-200', hindiLetter: 'बे', hindiWord: 'बेला (Bela)' },
  { letter: 'W', word: 'Watermelon', emoji: '🍉', color: 'bg-green-100 hover:bg-green-200 text-green-600 border-green-300', hindiLetter: 'त', hindiWord: 'तरबूज (Tarbooj)' },
  { letter: 'X', word: 'Xylophone', emoji: '🪵', color: 'bg-yellow-100 hover:bg-yellow-150 text-amber-900 border-yellow-300', hindiLetter: 'का', hindiWord: 'काष्ठतरंग (Kasht-tarang)' },
  { letter: 'Y', word: 'Yacht', emoji: '⛵', color: 'bg-blue-100 hover:bg-blue-200 text-blue-600 border-blue-300', hindiLetter: 'ना', hindiWord: 'नाव (Naav)' },
  { letter: 'Z', word: 'Zebra', emoji: '🦓', color: 'bg-slate-200 hover:bg-slate-300 text-slate-800 border-slate-400', hindiLetter: 'जे', hindiWord: 'जेब्रा (Zebra)' },
];

export const NUMBERS_DATA: NumberItem[] = [
  { value: 1, word: 'One', hindiWord: 'एक (Ek)', emoji: '🎈', color: 'from-rose-400 to-red-500' },
  { value: 2, word: 'Two', hindiWord: 'दो (Do)', emoji: '⭐️', color: 'from-amber-400 to-yellow-500' },
  { value: 3, word: 'Three', hindiWord: 'तीन (Teen)', emoji: '🍎', color: 'from-emerald-400 to-green-500' },
  { value: 4, word: 'Four', hindiWord: 'चार (Chaar)', emoji: '🦋', color: 'from-sky-400 to-blue-500' },
  { value: 5, word: 'Five', hindiWord: 'पाँच (Paanch)', emoji: '🌸', color: 'from-pink-400 to-rose-500' },
  { value: 6, word: 'Six', hindiWord: 'छह (Chheh)', emoji: '🦆', color: 'from-cyan-400 to-teal-500' },
  { value: 7, word: 'Seven', hindiWord: 'सात (Saat)', emoji: '🍓', color: 'from-purple-400 to-fuchsia-500' },
  { value: 8, word: 'Eight', hindiWord: 'आठ (Aath)', emoji: '🍒', color: 'from-red-400 to-rose-500' },
  { value: 9, word: 'Nine', hindiWord: 'नौ (Nau)', emoji: '🍃', color: 'from-green-400 to-emerald-500' },
  { value: 10, word: 'Ten', hindiWord: 'दस (Das)', emoji: '🍬', color: 'from-violet-400 to-purple-500' },
];

export const HUNGRY_ANIMALS = [
  { name: 'Monkey', emoji: '🐒', food: '🍌', color: 'bg-amber-100 border-amber-300 text-amber-700', englishFood: 'Bananas', hindiFood: 'केले' },
  { name: 'Lion', emoji: '🦁', food: '🥩', color: 'bg-orange-100 border-orange-300 text-orange-700', englishFood: 'Steaks', hindiFood: 'मांस' },
  { name: 'Panda', emoji: '🐼', food: '🎍', color: 'bg-emerald-100 border-emerald-300 text-emerald-800', englishFood: 'Bamboos', hindiFood: 'बांस' },
  { name: 'Rabbit', emoji: '🐰', food: '🥕', color: 'bg-rose-50 border-rose-200 text-rose-700', englishFood: 'Carrots', hindiFood: 'गाजर' },
  { name: 'Frog', emoji: '🐸', food: '🪰', color: 'bg-green-100 border-green-300 text-green-700', englishFood: 'Flies', hindiFood: 'मक्खियां' },
];
