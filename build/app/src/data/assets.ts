import { CharacterId, SceneId } from '../types/game';

/**
 * 已安装正式油画资产注册表（全部 16 位角色立绘 + 14 张 9:16 竖屏场景，30/30 齐全）。
 */
export const INSTALLED_PORTRAITS = new Set<CharacterId>([
  'albert',
  'benedetto',
  'bertuccio',
  'busoni',
  'caderousse',
  'count',
  'danglars',
  'dantes',
  'faria',
  'fernand',
  'haydee',
  'mercedes',
  'morrel',
  'sinbad',
  'valentine',
  'villefort'
]);

export const INSTALLED_SCENES = new Set<SceneId>([
  'sc_auteuil_garden',
  'sc_catalan_village',
  'sc_chateau_if',
  'sc_marseille_harbor',
  'sc_mercedes_night',
  'sc_monte_cristo_cave',
  'sc_morrel_study',
  'sc_paris_bourse',
  'sc_paris_chamber',
  'sc_roman_catacomb',
  'sc_stormy_sea',
  'sc_sunrise_sea',
  'sc_villefort_mansion',
  'sc_villefort_office'
]);

/** 若已放入微信赞赏码 public/assets/tip_qr.jpg，将此开关改为 true 即可在赞赏弹窗内自动展示 */
export const HAS_TIP_QR = false;
