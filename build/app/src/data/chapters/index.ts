import { ChapterData, ChapterId } from '../../types/game';
import { ch0_marseille } from './ch0_marseille';
import { ch1_chateau_if } from './ch1_chateau_if';
import { ch2_escape } from './ch2_escape';
import { ch3_morrel } from './ch3_morrel';
import { ch4_auteuil } from './ch4_auteuil';
import { ch5_peers } from './ch5_peers';
import { ch6_court } from './ch6_court';
import { ch7_finale } from './ch7_finale';

export const CHAPTERS: Record<ChapterId, ChapterData> = {
  ch0: ch0_marseille,
  ch1: ch1_chateau_if,
  ch2: ch2_escape,
  ch3: ch3_morrel,
  ch4: ch4_auteuil,
  ch5: ch5_peers,
  ch6: ch6_court,
  ch7: ch7_finale
};

export const CHAPTER_ORDER: ChapterId[] = [
  'ch0',
  'ch1',
  'ch2',
  'ch3',
  'ch4',
  'ch5',
  'ch6',
  'ch7'
];
