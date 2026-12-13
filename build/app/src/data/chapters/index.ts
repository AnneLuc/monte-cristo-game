import { ChapterData, ChapterId } from '../../types/game';
import { ch0_marseille } from './ch0_marseille';
import { ch1_chateau_if } from './ch1_chateau_if';
import { ch2_escape } from './ch2_escape';
import { ch3_morrel } from './ch3_morrel';
import { ch4_auteuil } from './ch4_auteuil';
import { ch5_peers } from './ch5_peers';
import { ch6_court } from './ch6_court';
import { ch7_finale } from './ch7_finale';
import { conv_ch1 } from './convergence_route';
import { dan_ch1, dan_ch2, dan_ch3, dan_ch4 } from './danglars_route';
import { mer_ch1, mer_ch2, mer_ch3, mer_ch4 } from './mercedes_route';
import { vil_ch1, vil_ch2, vil_ch3, vil_ch4 } from './villefort_route';

export const CHAPTERS: Record<ChapterId, ChapterData> = {
  ch0: ch0_marseille,
  ch1: ch1_chateau_if,
  ch2: ch2_escape,
  ch3: ch3_morrel,
  ch4: ch4_auteuil,
  ch5: ch5_peers,
  ch6: ch6_court,
  ch7: ch7_finale,
  mer_ch1,
  mer_ch2,
  mer_ch3,
  mer_ch4,
  vil_ch1,
  vil_ch2,
  vil_ch3,
  vil_ch4,
  dan_ch1,
  dan_ch2,
  dan_ch3,
  dan_ch4,
  conv_ch1
};

export const CHAPTER_ORDER: ChapterId[] = [
  'ch0',
  'ch1',
  'ch2',
  'ch3',
  'ch4',
  'ch5',
  'ch6',
  'ch7',
  'mer_ch1',
  'mer_ch2',
  'mer_ch3',
  'mer_ch4',
  'vil_ch1',
  'vil_ch2',
  'vil_ch3',
  'vil_ch4',
  'dan_ch1',
  'dan_ch2',
  'dan_ch3',
  'dan_ch4',
  'conv_ch1'
];
