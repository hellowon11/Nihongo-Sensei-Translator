export interface ExampleSentence {
  japanese: string;
  romaji: string;
  english: string;
  chinese: string;
  pinyin?: string;
  type?: 'formal' | 'casual' | 'idiom';
}

export interface RelatedWord {
  word: string;
  reading: string;
  meaning: string;
  type: string; // e.g., Synonym, Antonym, Compound
}

export interface WordData {
  id: string; // Unique ID for history
  timestamp: number; // For sorting history
  word: string;
  reading: string;
  romaji: string;
  alternative_readings?: string[]; // New field for other readings
  meaning_en: string;
  meaning_zh: string;
  part_of_speech: string;
  jlpt_level?: string;
  sentences: ExampleSentence[];
  related_vocabulary?: RelatedWord[];
  breakdown: string; // Grammar or Kanji breakdown
  cultural_note?: string;
  visual_prompt?: string; // New field: A concrete description for the image generator
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING_TEXT = 'LOADING_TEXT',
  LOADING_MEDIA = 'LOADING_MEDIA',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface AudioState {
  isLoading: boolean;
  isPlaying: boolean;
  buffer: AudioBuffer | null;
}