export enum CardState {
  HIDDEN = 'hidden',
  FLIPPED = 'flipped',
  MATCHED = 'matched',
}

export interface CardData {
  id: number;
  pairId: number;
  imageUrl: string;
  state: CardState;
}

export type ThemeType = 'Manga' | 'Tech' | 'Nature' | 'Cyberpunk';

export const THEMES: ThemeType[] = ['Manga', 'Tech', 'Nature', 'Cyberpunk'];
