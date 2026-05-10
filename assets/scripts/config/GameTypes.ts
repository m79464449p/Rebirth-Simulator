export type StatKey = 'life' | 'wealth' | 'wisdom' | 'charm' | 'health';

export type StatMap = Record<StatKey, number>;

export interface StatDelta {
  life?: number;
  wealth?: number;
  wisdom?: number;
  charm?: number;
  health?: number;
}

export interface EventOption {
  id: string;
  text: string;
  delta?: StatDelta;
  next?: string;
  randomPool?: string;
  condition?: string;
}

export interface StoryEvent {
  id: string;
  title: string;
  text: string;
  artKey?: string;
  options: EventOption[];
  weight?: number;
  tags?: string[];
}

export interface EndingRule {
  id: string;
  title: string;
  text: string;
  condition: string;
  rank: string;
  artKey?: string;
}

export interface ArtEntry {
  key: string;
  name: string;
  path: string;
  mood: string;
  primaryColor: string;
  accentColor: string;
}

export interface ArtConfig {
  defaultArtKey: string;
  endingArtKey: string;
  entries: ArtEntry[];
}

export interface GameSnapshot {
  stats: StatMap;
  eventId: string;
  age: number;
  history: string[];
  endingId?: string;
}

export interface GameDataBundle {
  initStats: StatMap;
  events: StoryEvent[];
  endings: EndingRule[];
  art: ArtConfig;
}

export interface GameDataFiles {
  initStats?: unknown;
  events?: unknown;
  endings?: unknown;
  art?: unknown;
}

export interface GameDataLoadResult {
  data: GameDataBundle;
  warnings: string[];
}
