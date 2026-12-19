export type GameId = 'hub' | 'shinchan' | 'doraemon' | 'kochikame' | 'kiteretsu' | 'multiverse';

export interface DialogueLine {
  speaker: string;
  hindiPhrase?: string;
  text: string;
  avatar: string;
  emotion?: 'neutral' | 'angry' | 'shocked' | 'happy' | 'smug';
}

export interface Cutscene {
  id: string;
  title: string;
  subtitle: string;
  lines: DialogueLine[];
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  reducedMotion: boolean;
  difficulty: 'normal' | 'hard' | 'arcade';
  devUnlockAll: boolean;
}

export interface GameProgress {
  fragments: {
    shinchan: boolean;
    doraemon: boolean;
    kochikame: boolean;
    kiteretsu: boolean;
  };
  highScores: Record<string, number>;
  unlockedCharacters: string[];
  settings: GameSettings;
}

export type FighterId = 'shinchan' | 'doraemon' | 'ryotsu' | 'korosuke' | 'action_kamen' | 'gian' | 'honda' | 'butagorilla';

export interface FighterMeta {
  id: FighterId;
  name: string;
  series: string;
  title: string;
  color: string;
  accentColor: string;
  portrait: string;
  unlocked: boolean;
  hp: number;
  maxHp: number;
  speed: number;
  power: number;
  specialMeter: number;
  maxSpecial: number;
  abilities: {
    name: string;
    description: string;
    key: string;
  }[];
  superMove: {
    name: string;
    description: string;
    hindiCatchphrase: string;
  };
}
