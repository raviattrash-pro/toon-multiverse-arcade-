export type EpisodeId = 
  | 'prologue'
  | 'shinchan_episode'
  | 'doraemon_episode'
  | 'kochikame_episode'
  | 'kiteretsu_episode'
  | 'nexus_crossover';

export type GameScene = 
  | 'room_2000s'
  | 'nohara_living_room'
  | 'kasukabe_street_park'
  | 'memory_reconstruction'
  | 'doraemon_school_loop'
  | 'kochikame_precinct'
  | 'kiteretsu_workshop'
  | 'editor_nexus_core'
  | 'ending_perfect'
  | 'ending_unfinished';

export interface ClueItem {
  id: string;
  name: string;
  hindiName?: string;
  description: string;
  icon: string;
  foundIn: string;
  usedInPuzzle?: boolean;
}

export interface InteractiveObject3D {
  id: string;
  name: string;
  position: [number, number, number];
  prompt: string;
  inspectionDialogue: {
    speaker: string;
    text: string;
    hindiPhrase?: string;
    avatar: string;
  }[];
  isInspected?: boolean;
  givesClueId?: string;
  actionTrigger?: 'open_closet' | 'turn_on_tv' | 'sniff_scent' | 'talk_kazama' | 'talk_masao' | 'examine_rift';
}

export interface MemoryMoment {
  id: string;
  sequenceOrder: number;
  title: string;
  hindiTitle: string;
  description: string;
  quote: string;
  isUnlocked: boolean;
  icon: string;
}

export interface EpisodeProgress {
  currentEpisode: EpisodeId;
  currentScene: GameScene;
  clues: ClueItem[];
  reconstructedMemories: string[];
  misaeReturnTimer: number; // in seconds
  roomCleanlinessScore: number;
  unlockedEpisodes: EpisodeId[];
  isCrtOn: boolean;
  audioVolume: number;
}
