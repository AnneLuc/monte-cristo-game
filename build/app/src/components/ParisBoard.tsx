import React, { useState } from 'react';
import { SoundEngine } from '../audio/soundEngine';
import { PlatformAdapter } from '../platform/adapter';
import { BondKey, StatDelta } from '../types/game';

interface Props {
  title: string;
  subtitle: string;
  initialFrancs: number;
  maxTurns: number;
  onFinish: (result: {
    delta: StatDelta;
    flags: Record<string, boolean>;
    logSummary: string;
  }) => void;
}

interface HouseState {
  morcerf: number;
  danglars: number;
  villefort: number;
}

interface SchemeCard {
  id: string;
  name: string;
  ally: string;
  cost: number;
  desc: string;
  effectText: string;
  apply: (h: HouseState) => {
    houses: HouseState;
    iron?: number;
    mercy?: number;
    truth?: number;
    bonds?: Partial<Record<BondKey, number>>;
    flag?: string;
    feedback: string;
  };
}

const SCHEMES: SchemeCard[] = [
  {
    id: 'sch_press',
    name: '赞助《公正报》头版调查',
    ally: '舆论暗棋',
    cost: 400000,
    desc: '匿名提供雅尼纳档案副本，引发巴黎政坛舆论地震，同时惊动债券市场。',
    effectText: '莫尔塞夫防线 -45% · 腾格拉尔联动 -15%',
    apply: (h) => ({
      houses: {
        ...h,
        morcerf: Math.max(0, h.morcerf - 45),
        danglars: Math.max(0, h.danglars - 15)
      },
      truth: 1,
      iron: 5,
      feedback: '《公正报》连夜加印号外！莫尔塞夫名誉剧烈动摇，交易所亦风声鹤唳。'
    })
  },
  {
    id: 'sch_haydee',
    name: '邀海黛核验雅尼纳密约',
    ally: '海黛协助',
    cost: 200000,
    desc: '重金聘请希腊公证人核实海黛出庭资格，补齐击垮莫尔塞夫的最后一块拼图。',
    effectText: '莫尔塞夫防线 -55% · 海黛羁绊提升',
    apply: (h) => ({
      houses: { ...h, morcerf: Math.max(0, h.morcerf - 55) },
      truth: 1,
      bonds: { haydee: 18 },
      flag: 'board_morcerf_prepared',
      feedback: '公证文书齐备！海黛坚定颔首：“随时可以步入贵族院。”'
    })
  },
  {
    id: 'sch_telegraph_bribe',
    name: '重金买通山顶信号塔电报员',
    ally: '金融奇袭',
    cost: 600000,
    desc: '在蒙勒里信号塔安插内线，随时可发出足以颠覆西班牙公债的改写急报。',
    effectText: '腾格拉尔防线 -55% · 维尔福警觉受牵制 -15%',
    apply: (h) => ({
      houses: {
        ...h,
        danglars: Math.max(0, h.danglars - 55),
        villefort: Math.max(0, h.villefort - 15)
      },
      iron: 6,
      truth: 1,
      flag: 'board_telegraph_ready',
      feedback: '信号塔电报员收下了金袋——腾格拉尔最信赖的金融命门已落入你的掌心！'
    })
  },
  {
    id: 'sch_credit_run',
    name: '试探腾格拉尔银行现金底仓',
    ally: '威尔莫勋爵',
    cost: 500000,
    desc: '以无限额信用证预先提取大额现款，并联合罗马银行制造挤兑恐慌。',
    effectText: '腾格拉尔防线 -45% · 强化破局威慑',
    apply: (h) => ({
      houses: { ...h, danglars: Math.max(0, h.danglars - 45) },
      iron: 8,
      feedback: '腾格拉尔银行柜台现金告急，男爵被迫四处拆借高息短债！'
    })
  },
  {
    id: 'sch_benedetto',
    name: '护送贝尼代托踏入巴黎沙龙',
    ally: '贝尔图乔',
    cost: 500000,
    desc: '为欧特伊旧案弃婴包装贵族身份，将其精准推上维尔福主持的重罪法庭。',
    effectText: '维尔福防线 -55%（莫尔塞夫已动摇时额外 -20%）',
    apply: (h) => {
      const bonus = h.morcerf <= 50 ? 20 : 0;
      return {
        houses: { ...h, villefort: Math.max(0, h.villefort - 55 - bonus) },
        iron: 6,
        truth: 1,
        flag: 'board_villefort_trapped',
        feedback:
          bonus > 0
            ? '借莫尔塞夫风波牵制视线，贝尼代托悄然潜入巴黎上流圈，维尔福防线大溃！'
            : '贝尔图乔办妥了一切，维尔福丝毫未察觉当年活埋的孩子已近在咫尺。'
      };
    }
  },
  {
    id: 'sch_valentine_shield',
    name: '暗派名医与眼线守护瓦朗蒂娜',
    ally: '布索尼神父',
    cost: 300000,
    desc: '提前在维尔福府邸外围布下保护网，既盯紧维尔福动向，也守住恩人之子的挚爱。',
    effectText: '维尔福防线 -35% · 仁心与莫雷尔羁绊大幅提升',
    apply: (h) => ({
      houses: { ...h, villefort: Math.max(0, h.villefort - 35) },
      mercy: 15,
      truth: 1,
      bonds: { morrel: 20 },
      flag: 'board_valentine_guarded',
      feedback: '眼线迅速传回府内密报——你不仅摸清维尔福家暗流，也为瓦朗蒂娜留好了生门。'
    })
  }
];

function formatFrancs(n: number): string {
  return `${Math.round(n / 10000)} 万法郎`;
}

export const ParisBoard: React.FC<Props> = ({
  title,
  subtitle,
  initialFrancs,
  maxTurns,
  onFinish
}) => {
  const [francs, setFrancs] = useState(initialFrancs);
  const [turnsLeft, setTurnsLeft] = useState(maxTurns);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [houses, setHouses] = useState<HouseState>({
    morcerf: 100,
    danglars: 100,
    villefort: 100
  });
  const [accDelta, setAccDelta] = useState<{
    iron: number;
    mercy: number;
    truth: number;
    bonds: Partial<Record<BondKey, number>>;
  }>({ iron: 0, mercy: 0, truth: 0, bonds: {} });
  const [accFlags, setAccFlags] = useState<Record<string, boolean>>({});
  const [feed, setFeed] = useState('选择下方暗棋部署巴黎布局——不同出牌顺序将触发三家连锁动摇！');

  const spentTotal = initialFrancs - francs;
  const shakenCount = [houses.morcerf, houses.danglars, houses.villefort].filter((v) => v <= 60).length;
  const canConclude = turnsLeft === 0 || usedIds.length >= 2;

  const handlePlayScheme = (sch: SchemeCard) => {
    if (turnsLeft <= 0 || usedIds.includes(sch.id)) return;
    if (francs < sch.cost) {
      SoundEngine.play('present_fail');
      setFeed('法郎筹码不足以执行此项布局，请挑选其他策略或结束本轮收网。');
      return;
    }

    SoundEngine.play('seal');
    PlatformAdapter.vibrate('medium');
    const res = sch.apply(houses);
    setHouses(res.houses);
    setFrancs((f) => f - sch.cost);
    setTurnsLeft((t) => t - 1);
    setUsedIds((prev) => [...prev, sch.id]);
    setFeed(res.feedback);

    setAccDelta((prev) => ({
      iron: prev.iron + (res.iron ?? 0),
      mercy: prev.mercy + (res.mercy ?? 0),
      truth: prev.truth + (res.truth ?? 0),
      bonds: {
        mercedes: (prev.bonds.mercedes ?? 0) + (res.bonds?.mercedes ?? 0),
        haydee: (prev.bonds.haydee ?? 0) + (res.bonds?.haydee ?? 0),
        faria: (prev.bonds.faria ?? 0) + (res.bonds?.faria ?? 0),
        morrel: (prev.bonds.morrel ?? 0) + (res.bonds?.morrel ?? 0)
      }
    }));

    if (res.flag) {
      setAccFlags((prev) => ({ ...prev, [res.flag!]: true }));
    }
  };

  const handleConclude = () => {
    SoundEngine.play('present_ok');
    onFinish({
      delta: {
        francs: -spentTotal,
        iron: accDelta.iron,
        mercy: accDelta.mercy,
        truth: accDelta.truth,
        bonds: accDelta.bonds
      },
      flags: accFlags,
      logSummary: `巴黎棋局沙盘布局完成：耗资 ${formatFrancs(spentTotal)}，动摇 ${shakenCount}/3 大势力防线。`
    });
  };

  const houseCards = [
    { key: 'morcerf', name: '莫尔塞夫府', label: '荣誉防线', img: './assets/portraits/fernand.jpg', val: houses.morcerf, color: '#d46a6a' },
    { key: 'danglars', name: '腾格拉尔行', label: '资金防线', img: './assets/portraits/danglars.jpg', val: houses.danglars, color: '#e0a85c' },
    { key: 'villefort', name: '维尔福署', label: '司法防线', img: './assets/portraits/villefort.jpg', val: houses.villefort, color: '#7ea3cc' }
  ];

  return (
    <div className="overlay-full" style={{ padding: '14px 12px', justifyContent: 'flex-start', overflowY: 'auto' }}>
      <div style={{ width: '100%', maxWidth: 386 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--accent-gold)' }}>
            PARIS STRATEGY BOARD · 幕后操盘沙盘
          </div>
          <h2 style={{ margin: '3px 0', fontFamily: 'var(--font-serif)', fontSize: 20, color: 'var(--accent-gold-soft)' }}>
            {title}
          </h2>
          <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{subtitle}</div>
        </div>

        {/* Resource bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '8px 12px',
            borderRadius: 10,
            background: 'rgba(17, 24, 39, 0.92)',
            border: '1px solid var(--border-gold)',
            marginBottom: 10,
            fontSize: 12
          }}
        >
          <span>
            💰 筹码：<strong style={{ color: '#f0d9a8' }}>{formatFrancs(francs)}</strong>
          </span>
          <span>
            ♟ 剩余行动：<strong style={{ color: turnsLeft > 0 ? '#7cc4d9' : '#e88b90' }}>{turnsLeft}/{maxTurns}</strong>
          </span>
        </div>

        {/* 3 Parisian Houses */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 10 }}>
          {houseCards.map((hc) => (
            <div
              key={hc.key}
              style={{
                background: 'rgba(14, 20, 34, 0.95)',
                border: `1px solid ${hc.val <= 50 ? '#d4af6a' : 'rgba(212,175,106,0.28)'}`,
                borderRadius: 11,
                padding: '8px 6px',
                textAlign: 'center'
              }}
            >
              <img
                src={hc.img}
                alt={hc.name}
                style={{
                  width: 44,
                  height: 54,
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  borderRadius: '22px 22px 6px 6px',
                  border: `1px solid ${hc.color}`,
                  marginBottom: 4
                }}
              />
              <div style={{ fontSize: 11.5, fontWeight: 700, fontFamily: 'var(--font-serif)', color: '#f4efe6' }}>
                {hc.name}
              </div>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>
                {hc.label} {hc.val}%
              </div>
              <div className="timer-track" style={{ height: 5 }}>
                <div style={{ height: '100%', width: `${hc.val}%`, background: hc.color, transition: 'width 0.35s ease' }} />
              </div>
            </div>
          ))}
        </div>

        {/* Live intelligence feedback */}
        <div
          style={{
            fontSize: 12,
            lineHeight: 1.5,
            padding: '8px 11px',
            borderRadius: 9,
            background: 'rgba(212,175,106,0.14)',
            border: '1px solid rgba(212,175,106,0.34)',
            color: '#f5e2ba',
            marginBottom: 10
          }}
        >
          ♟ {feed}
        </div>

        {/* Tactical scheme cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 12 }}>
          {SCHEMES.map((sch) => {
            const used = usedIds.includes(sch.id);
            const disabled = used || turnsLeft <= 0 || francs < sch.cost;
            return (
              <button
                key={sch.id}
                className="choice-btn"
                disabled={disabled}
                style={{
                  opacity: used ? 0.48 : disabled ? 0.58 : 1,
                  padding: '9px 11px'
                }}
                onClick={() => handlePlayScheme(sch)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#fff3dc' }}>
                    {used ? '✓ ' : ''}
                    {sch.name}
                  </span>
                  <span
                    style={{
                      fontSize: 10.5,
                      padding: '2px 7px',
                      borderRadius: 999,
                      background: 'rgba(212,175,106,0.16)',
                      color: 'var(--accent-gold-soft)',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {sch.ally} · {formatFrancs(sch.cost)}
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: '#cfc8ba', marginTop: 4, lineHeight: 1.45 }}>{sch.desc}</div>
                <div style={{ fontSize: 10.5, color: 'var(--accent-gold)', marginTop: 3 }}>{sch.effectText}</div>
              </button>
            );
          })}
        </div>

        <button
          className="primary-btn"
          disabled={!canConclude}
          style={{ opacity: canConclude ? 1 : 0.45 }}
          onClick={handleConclude}
        >
          {turnsLeft === 0
            ? '棋局布阵完毕！开始巴黎总收网 →'
            : canConclude
            ? `已部署 ${usedIds.length} 枚暗棋 · 提前收网推进主线 →`
            : '请至少落子 2 枚暗棋（或耗尽 4 次行动）'}
        </button>
      </div>
    </div>
  );
};
