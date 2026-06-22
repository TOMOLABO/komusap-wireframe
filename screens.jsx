// screens.jsx — Each screen of the app as a self-contained component
// All screens are 402 x 874 (iPhone frame inner size)

const C = {
  green: '#00713C',        // primary brand green (彩度UP)
  greenBright: '#00A86B',  // vivid emerald — gradient highlight
  greenDark: '#00501F',    // deep end for gradients
  orange: '#FF7A1A',       // hot accent
  orangeDeep: '#E85D00',   // darker orange for text on light
  gold: '#FFC23D',         // XP / highlight gold
  teal: '#2DD4BF',         // fresh sub accent
  bg: '#F7F6F1',
  white: '#FFFFFF',
  text: '#16201A',
  muted: '#5F6B62',
  line: '#E6E4DC',
  lineDark: '#D4D1C5',
  card: '#FFFFFF',
};

// Reusable vivid styles
const GRAD_GREEN = 'linear-gradient(140deg, #00A86B 0%, #00713C 58%, #00501F 100%)';
const GRAD_ORANGE = 'linear-gradient(135deg, #FFC23D 0%, #FF7A1A 100%)';
const GLOW_ORANGE = '0 6px 18px rgba(255,122,26,0.38)';
const GLOW_GREEN = '0 8px 22px rgba(0,113,60,0.28)';
// High-contrast highlight for numbers placed ON the green hero (legibility)
const HILITE = '#FFD84D';
const HILITE_SHADOW = '0 1px 4px rgba(0,0,0,0.30)';

const FONT = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", -apple-system, system-ui, sans-serif';

// ─────────────────────────────────────────────────────────────
// Common chrome pieces
// ─────────────────────────────────────────────────────────────
function StatusDots({ dark = false }) {
  const c = dark ? '#fff' : '#000';
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '16px 28px 8px', fontFamily: FONT, fontWeight: 600, fontSize: 15, color: c,
    }}>
      <span>9:41</span>
      <span style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
        <svg width="16" height="10" viewBox="0 0 16 10"><rect x="0" y="6" width="3" height="4" rx="0.5" fill={c}/><rect x="4" y="4" width="3" height="6" rx="0.5" fill={c}/><rect x="8" y="2" width="3" height="8" rx="0.5" fill={c}/><rect x="12" y="0" width="3" height="10" rx="0.5" fill={c}/></svg>
        <svg width="22" height="11" viewBox="0 0 22 11"><rect x="0.5" y="0.5" width="18" height="10" rx="2.5" stroke={c} strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="15" height="7" rx="1.5" fill={c}/><rect x="20" y="3.5" width="1.5" height="4" rx="0.5" fill={c} fillOpacity="0.4"/></svg>
      </span>
    </div>
  );
}

function TabBar({ active = 'home' }) {
  const items = [
    { id: 'home', label: 'ホーム', icon: (s) => <path d="M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-7h-6v7H4a1 1 0 01-1-1V11z" stroke={s} strokeWidth="1.6" fill="none" strokeLinejoin="round"/> },
    { id: 'quiz', label: '問題', icon: (s) => <><rect x="4" y="3" width="16" height="18" rx="2" stroke={s} strokeWidth="1.6" fill="none"/><path d="M8 8h8M8 12h8M8 16h5" stroke={s} strokeWidth="1.6" strokeLinecap="round"/></> },
    { id: 'video', label: '動画', icon: (s) => <><rect x="2" y="5" width="20" height="14" rx="2" stroke={s} strokeWidth="1.6" fill="none"/><path d="M10 9l5 3-5 3V9z" fill={s}/></> },
    { id: 'league', label: '順位', icon: (s) => <><path d="M6 4h12v3a6 6 0 01-12 0V4z" stroke={s} strokeWidth="1.6" fill="none" strokeLinejoin="round"/><path d="M6 5H3v2a3 3 0 003 2.5M18 5h3v2a3 3 0 01-3 2.5" stroke={s} strokeWidth="1.6" fill="none"/><path d="M12 13v4M8 20h8M9 20a3 3 0 016 0" stroke={s} strokeWidth="1.6" fill="none" strokeLinecap="round"/></> },
    { id: 'news', label: 'コンテンツ', icon: (s) => <><path d="M6 8a6 6 0 1112 0v5l1.5 3h-15L6 13V8z" stroke={s} strokeWidth="1.6" fill="none" strokeLinejoin="round"/><path d="M10 19a2 2 0 004 0" stroke={s} strokeWidth="1.6" fill="none"/></> },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 78, background: '#FFFFFF',
      borderTop: `1px solid ${C.line}`,
      display: 'flex', paddingBottom: 22, paddingTop: 8,
      fontFamily: FONT,
    }}>
      {items.map(it => {
        const on = it.id === active;
        const color = on ? C.green : '#9A988E';
        return (
          <div key={it.id} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24">{it.icon(color)}</svg>
            <span style={{ fontSize: 10.5, fontWeight: on ? 700 : 500, color, letterSpacing: 0.5 }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// Generic top bar (for non-home screens)
function TopBar({ title, back = true, right = null, dark = false }) {
  const fg = dark ? '#fff' : C.text;
  return (
    <div style={{
      height: 52, display: 'flex', alignItems: 'center',
      padding: '0 16px', fontFamily: FONT,
      borderBottom: dark ? 'none' : `1px solid ${C.line}`,
      background: dark ? 'transparent' : '#fff',
      position: 'relative',
    }}>
      {back ? (
        <svg width="22" height="22" viewBox="0 0 24 24" style={{ marginRight: 6 }}>
          <path d="M15 5l-7 7 7 7" stroke={fg} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ) : <div style={{ width: 28 }} />}
      <div style={{ flex: 1, fontSize: 17, fontWeight: 700, color: fg, textAlign: 'center', marginRight: back ? 28 : 0 }}>{title}</div>
      {right}
    </div>
  );
}

function Pill({ children, bg = C.orange, fg = '#fff', size = 'md', style = {} }) {
  const sizes = { sm: { p: '6px 12px', fs: 12 }, md: { p: '10px 18px', fs: 14 }, lg: { p: '16px 24px', fs: 16 } };
  const s = sizes[size];
  return (
    <div style={{
      background: bg, color: fg, padding: s.p, borderRadius: 999,
      fontFamily: FONT, fontWeight: 700, fontSize: s.fs,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      ...style,
    }}>{children}</div>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.card, borderRadius: 12, padding: 16,
      boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)',
      border: `1px solid ${C.line}`,
      ...style,
    }}>{children}</div>
  );
}

// SVG placeholder for "image" — diagonal lines on muted bg
function ImgPH({ w = '100%', h = 80, label = '', radius = 8, color = '#D5D2C4', bg = '#EFEDE3' }) {
  return (
    <div style={{
      width: w, height: h, background: bg, borderRadius: radius,
      position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: FONT, fontSize: 11, color: C.muted, fontWeight: 500,
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} preserveAspectRatio="none">
        <line x1="0" y1="100%" x2="100%" y2="0" stroke={color} strokeWidth="1"/>
        <line x1="0" y1="0" x2="100%" y2="100%" stroke={color} strokeWidth="1"/>
      </svg>
      {label && <span style={{ position: 'relative', background: bg, padding: '2px 6px' }}>{label}</span>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Gamification primitives (streak / XP / level / ring)
// ─────────────────────────────────────────────────────────────
function RingProgress({ pct = 60, size = 60, stroke = 7, color = C.orange, track = '#EFEDE3', children }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const off = circ * (1 - pct / 100);
  return (
    <div style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle cx={size/2} cy={size/2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>{children}</div>
    </div>
  );
}

function Flame({ size = 16, dim = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M12 2c1 3.5-1.5 4.5-1.5 7 0 1.4 1 2.5 2.3 2.5 1.6 0 2.2-1.4 1.9-2.8 2 1.4 3.3 3.6 3.3 6.1 0 3.6-3 6.2-6.5 6.2S5 18.6 5 15c0-4.2 4-6 4-9 0-1.2 1.2-2.6 3-4z"
        fill={dim ? '#D8D5C9' : '#FF7A1A'} />
      <path d="M12 13c.6 1.2-.4 2-.4 3 0 .9.7 1.6 1.6 1.6.9 0 1.5-.8 1.4-1.7.7.6 1.1 1.5 1.1 2.4 0 1.8-1.4 3-3.1 3S10 19.6 10 17.8c0-1.6 1.6-2.5 2-4.8z"
        fill={dim ? '#EFEDE3' : '#FFC23D'} />
    </svg>
  );
}

// Home status card — streak, level/XP, league rank
function StatusCard() {
  const week = [
    { d: '月', on: true }, { d: '火', on: true }, { d: '水', on: true },
    { d: '木', on: true }, { d: '金', on: true }, { d: '土', on: true },
    { d: '日', on: false, today: true },
  ];
  return (
    <div style={{ margin: '0 16px 4px' }}>
      <div style={{
        background: '#fff', borderRadius: 16, border: `1px solid ${C.line}`,
        padding: '14px 16px', boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)',
      }}>
        {/* top row: streak + level + league */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* streak */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12,
              background: 'linear-gradient(135deg,#FFEFD6,#FFD8A8)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}><Flame size={22} /></div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900, color: C.text, lineHeight: 1 }}>
                12<span style={{ fontSize: 11, fontWeight: 700, marginLeft: 1 }}>日</span>
              </div>
              <div style={{ fontSize: 9.5, color: C.muted, fontWeight: 600, marginTop: 2 }}>連続学習</div>
            </div>
          </div>
          <div style={{ width: 1, height: 30, background: C.line, margin: '0 2px' }} />
          {/* today's points */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: C.orangeDeep, lineHeight: 1 }}>
              240<span style={{ fontSize: 11, fontWeight: 700, marginLeft: 1, color: C.text }}>pt</span>
            </div>
            <div style={{ fontSize: 9.5, color: C.muted, fontWeight: 600, marginTop: 2 }}>今日のポイント</div>
          </div>
          <div style={{ width: 1, height: 30, background: C.line, margin: '0 2px' }} />
          {/* today's rank */}
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 18, fontWeight: 900, color: C.green, lineHeight: 1 }}>
              4<span style={{ fontSize: 11, fontWeight: 700, color: C.text }}>位</span>
            </div>
            <div style={{ fontSize: 9.5, color: C.muted, fontWeight: 600, marginTop: 2 }}>今日の順位</div>
          </div>
        </div>
        {/* week streak row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
          {week.map((w, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <div style={{
                width: 26, height: 26, borderRadius: 13,
                background: w.on ? '#FFF1DD' : '#F2F0E8',
                border: w.today ? `1.5px dashed ${C.orange}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {w.on ? <Flame size={15} /> : <span style={{ fontSize: 10, color: C.lineDark }}>{w.today ? '今' : ''}</span>}
              </div>
              <span style={{ fontSize: 8.5, color: w.today ? C.orangeDeep : C.muted, fontWeight: w.today ? 800 : 500 }}>{w.d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Slim daily-ranking teaser banner (tappable → S13)
function DailyRankBanner() {
  return (
    <div style={{
      margin: '12px 16px 0',
      background: GRAD_GREEN,
      borderRadius: 14, padding: '12px 14px',
      display: 'flex', alignItems: 'center', gap: 12, color: '#fff',
      boxShadow: GLOW_GREEN,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0,
      }}>🏆</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800 }}>今日のポイントランキング ・ 4位</div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.85)', marginTop: 2, fontWeight: 600 }}>3位まであと 60pt ・ 集計まで残り 8時間</div>
      </div>
      <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round"/></svg>
    </div>
  );
}

// Daily brief — tomorrow's weather (by prefecture) + today's study fortune
function DailyBriefCard() {
  return (
    <div style={{ margin: '12px 16px 4px' }}>
      <div style={{
        borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.line}`, background: '#fff',
        boxShadow: '0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.04)',
      }}>
        {/* header strip */}
        <div style={{
          padding: '9px 14px', background: 'linear-gradient(120deg,#E7F5EF 0%,#FFF3DE 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: C.green, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span>☀️</span>今日のひとこと
          </div>
          <div style={{ fontSize: 10.5, color: C.muted, fontWeight: 600 }}>6月4日(火) ・ 福岡県</div>
        </div>

        {/* weather row */}
        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.line}` }}>
          <div style={{ fontSize: 34, lineHeight: 1 }}>⛅️</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10.5, color: C.muted, fontWeight: 700 }}>明日の天気 ・ 福岡</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginTop: 2 }}>晴れ時々くもり</div>
            <div style={{ fontSize: 10.5, color: C.teal, fontWeight: 700, marginTop: 2 }}>傘いらず、勉強日和です</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.text }}>
              <span style={{ color: C.orangeDeep }}>28°</span> <span style={{ color: C.muted, fontSize: 12 }}>/ 19°</span>
            </div>
            <div style={{ fontSize: 10, color: C.muted, marginTop: 3 }}>降水 20%</div>
          </div>
        </div>

        {/* teacher's daily advice row */}
        <div style={{ padding: '12px 14px', display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 18, background: C.green, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 14, fontWeight: 800,
          }}>松</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10.5, color: C.muted, fontWeight: 700 }}>講師からの今日のひとこと ・ 松浦先生</div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text, marginTop: 4, lineHeight: 1.6 }}>
              「直前期は新しい問題集に手を出すより、<b style={{ color: C.green }}>解いた問題の解き直し</b>が一番伸びます」
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// House-ad banner slot (自社プロモ枠) — 運営が差し替え可能なバナー枠。
// 外部広告は載せず、個別指導・キャンペーン・講座告知などの自社訴求専用。
function PromoBanner() {
  return (
    <div style={{ margin: '12px 16px 0', position: 'relative' }}>
      <div style={{
        borderRadius: 16, overflow: 'hidden', position: 'relative',
        background: 'linear-gradient(120deg, #013A1E 0%, #00713C 55%, #00A86B 100%)',
        padding: '16px 18px', color: '#fff', boxShadow: GLOW_GREEN,
      }}>
        {/* deco */}
        <div style={{ position: 'absolute', right: -24, top: -24, width: 110, height: 110, borderRadius: '50%', background: 'rgba(255,210,61,0.16)' }} />
        <div style={{ position: 'absolute', right: 18, bottom: -30, width: 70, height: 70, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ fontSize: 10, fontWeight: 800, color: HILITE, letterSpacing: 1 }}>＼ 合格まで最短ルート ／</div>
        <div style={{ fontSize: 16.5, fontWeight: 900, marginTop: 6, lineHeight: 1.45 }}>
          プロ講師の個別指導<br/>無料体験 受付中
        </div>
        <div style={{ fontSize: 10.5, opacity: 0.85, marginTop: 5 }}>あなた専用の学習プランを作成 ・ オンライン対応</div>
        <div style={{
          marginTop: 12, display: 'inline-block',
          background: GRAD_ORANGE, color: '#fff', borderRadius: 999,
          padding: '9px 20px', fontSize: 12.5, fontWeight: 800, boxShadow: GLOW_ORANGE,
        }}>無料で体験する →</div>
      </div>
      {/* slot indicator (wireframe annotation) */}
      <div style={{
        position: 'absolute', top: 8, right: 8,
        background: 'rgba(0,0,0,0.35)', color: '#fff', borderRadius: 4,
        padding: '2px 6px', fontSize: 8.5, fontWeight: 700, letterSpacing: 0.5,
      }}>自社プロモ枠</div>
    </div>
  );
}

// Compact promo slot — 文脈差し込み用（クリア演出・ランキング下部など）
function PromoSlotCompact({ title = 'もっと伸ばしたい人へ', sub = 'プロ講師の個別指導 ・ 無料体験 受付中' }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 14, padding: '13px 14px',
      display: 'flex', alignItems: 'center', gap: 12, position: 'relative',
      border: `1.5px solid ${C.gold}`,
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 12, background: 'linear-gradient(135deg,#FFF1DD,#FFE0B0)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0,
      }}>🚀</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: C.text }}>{title}</div>
        <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{
        background: GRAD_ORANGE, color: '#fff', borderRadius: 999,
        padding: '7px 13px', fontSize: 11, fontWeight: 800, flexShrink: 0, boxShadow: GLOW_ORANGE,
      }}>無料体験</div>
      <div style={{
        position: 'absolute', top: -7, right: 10,
        background: C.gold, color: '#6B4F1B', borderRadius: 4,
        padding: '1px 6px', fontSize: 8, fontWeight: 800, letterSpacing: 0.5,
      }}>自社プロモ枠</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 01: Splash
// ─────────────────────────────────────────────────────────────
function S01_Splash() {
  return (
    <div style={{ width: '100%', height: '100%', background: C.green, position: 'relative', fontFamily: FONT }}>
      <StatusDots dark />
      <div style={{
        position: 'absolute', inset: 0, display: 'flex',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18,
      }}>
        <div style={{
          width: 200, height: 200, borderRadius: 24, background: '#fff',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: 16, boxSizing: 'border-box', textAlign: 'center',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.green, lineHeight: 1.4, letterSpacing: 1 }}>令和式</div>
          <div style={{ width: 40, height: 2, background: C.orange, margin: '8px 0' }}/>
          <div style={{ fontSize: 14, fontWeight: 800, color: C.green, lineHeight: 1.4 }}>オンライン<br/>公務員大学校</div>
        </div>
        <div style={{ color: '#fff', fontSize: 12, opacity: 0.85, letterSpacing: 2 }}>公務員試験対策アプリ</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 02: Onboarding (slide 4 — final)
// ─────────────────────────────────────────────────────────────
function S02_Onboarding() {
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT }}>
      <StatusDots />
      <div style={{ position: 'absolute', top: 50, right: 20, fontSize: 13, color: C.muted, fontWeight: 600 }}>スキップ</div>
      <div style={{ paddingTop: 80, paddingLeft: 28, paddingRight: 28, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <ImgPH w={220} h={220} label="イラスト" radius={16} />
        <div style={{ marginTop: 36, fontSize: 22, fontWeight: 800, color: C.green, textAlign: 'center', lineHeight: 1.4 }}>
          試験情報、ぜんぶここに
        </div>
        <div style={{ marginTop: 14, fontSize: 13, color: C.muted, textAlign: 'center', lineHeight: 1.7 }}>
          全国の公務員試験スケジュールを<br/>まとめて確認
        </div>
        <div style={{ marginTop: 24, display: 'flex', gap: 6 }}>
          {[0, 1, 2, 3].map(i => (
            <div key={i} style={{
              width: i === 2 ? 18 : 6, height: 6, borderRadius: 3,
              background: i === 2 ? C.green : C.lineDark,
            }}/>
          ))}
        </div>
      </div>
      {/* Final slide CTAs */}
      <div style={{ position: 'absolute', bottom: 40, left: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{
          background: GRAD_ORANGE, color: '#fff', borderRadius: 14, padding: '16px 0',
          textAlign: 'center', fontWeight: 800, fontSize: 15, boxShadow: GLOW_ORANGE,
        }}>志望先を選んで始める</div>
        <div style={{
          background: 'transparent', color: C.green, borderRadius: 12, padding: '14px 0',
          textAlign: 'center', fontWeight: 700, fontSize: 14,
          border: `1.5px solid ${C.green}`,
        }}>とりあえず始める</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 03: Goal selection
// ─────────────────────────────────────────────────────────────
function S03_GoalSelect() {
  const cats = ['全国家公務員', '地方上級', '市役所', '警察', '消防'];
  const exams = [
    { name: '東京消防庁 I類', loc: '東京都', date: '2026年6月15日', sel: true },
    { name: '東京都 I類B', loc: '東京都', date: '2026年5月10日' },
    { name: '特別区 I類', loc: '23区', date: '2026年5月3日' },
    { name: '神奈川県 I種', loc: '神奈川県', date: '2026年6月22日' },
    { name: '横浜市 大学卒程度', loc: '横浜市', date: '2026年6月15日' },
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT }}>
      <StatusDots />
      <TopBar title="志望先を選択" />
      <div style={{ padding: '20px 20px 200px' }}>
        <div style={{ fontSize: 19, fontWeight: 800, color: C.text, lineHeight: 1.5 }}>
          あなたの第一志望を<br/>教えてください
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: C.muted }}>あとから変更できます</div>
        {/* お住まいの都道府県 */}
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginBottom: 6 }}>
            お住まいの都道府県 <span style={{ color: C.muted, fontWeight: 500 }}>（明日の天気・地元ランキングに使用）</span>
          </div>
          <div style={{
            background: '#fff', borderRadius: 10, padding: '12px 14px',
            border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: C.green }}>福岡県</span>
            <svg width="12" height="12" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" stroke={C.muted} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
        </div>
        {/* search */}
        <div style={{
          marginTop: 18, background: '#fff', borderRadius: 10, padding: '12px 14px',
          border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" stroke={C.muted} strokeWidth="2" fill="none"/><path d="M20 20l-3-3" stroke={C.muted} strokeWidth="2" strokeLinecap="round"/></svg>
          <span style={{ color: '#B5B2A8', fontSize: 13 }}>試験名・自治体名で検索</span>
        </div>
        {/* category tabs */}
        <div style={{ marginTop: 16, display: 'flex', gap: 8, overflow: 'hidden' }}>
          {cats.map((c, i) => (
            <div key={c} style={{
              padding: '7px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600,
              background: i === 1 ? C.green : '#fff',
              color: i === 1 ? '#fff' : C.muted,
              border: i === 1 ? 'none' : `1px solid ${C.line}`,
              whiteSpace: 'nowrap',
            }}>{c}</div>
          ))}
        </div>
        {/* result list */}
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {exams.map((e, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: 10, padding: '14px 14px',
              border: e.sel ? `2px solid ${C.green}` : `1px solid ${C.line}`,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.text }}>{e.name}</div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 3 }}>{e.loc} ・ {e.date}</div>
              </div>
              <div style={{
                width: 22, height: 22, borderRadius: 11,
                background: e.sel ? C.green : '#fff',
                border: `1.5px solid ${e.sel ? C.green : C.lineDark}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {e.sel && <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* sticky bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: '#fff', borderTop: `1px solid ${C.line}`, padding: '14px 20px 28px',
      }}>
        <div style={{ fontSize: 11, color: C.muted, marginBottom: 4 }}>選択中</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>東京消防庁 I類</div>
        <div style={{
          marginTop: 12, background: GRAD_ORANGE, color: '#fff', borderRadius: 12, padding: '14px 0',
          textAlign: 'center', fontWeight: 800, fontSize: 15, boxShadow: GLOW_ORANGE,
        }}>決定</div>
        <div style={{ textAlign: 'center', fontSize: 12, color: C.muted, marginTop: 10 }}>スキップする</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 04: Home tab — 3 variants based on hero state + history
// ─────────────────────────────────────────────────────────────
function HomeHero({ registered }) {
  if (registered) {
    const stats = [
      { icon: '🔥', num: '12', unit: '日', label: '連続学習' },
      { icon: '⭐️', num: '240', unit: 'pt', label: '今日のポイント' },
      { icon: '🏆', num: '4', unit: '位', label: '今日の順位' },
    ];
    return (
      <div style={{
        margin: '0 16px', borderRadius: 18, padding: '20px',
        background: GRAD_GREEN,
        color: '#fff', position: 'relative', overflow: 'hidden', boxShadow: GLOW_GREEN,
      }}>
        <div style={{
          position: 'absolute', right: -16, top: -16, width: 100, height: 100, borderRadius: '50%',
          background: 'rgba(255,210,61,0.14)',
        }}/>
        {/* exam + compact countdown (1 line) */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 12.5, fontWeight: 700 }}>
            <span style={{ opacity: 0.8, fontWeight: 600 }}>第一志望</span> ・ 東京消防庁 I類
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.14)', borderRadius: 999, padding: '4px 12px',
            fontSize: 12, fontWeight: 800,
          }}>あと <span style={{ color: HILITE, fontSize: 15, textShadow: HILITE_SHADOW }}>47</span> 日</div>
        </div>
        {/* unified stat row */}
        <div style={{ marginTop: 16, display: 'flex', background: 'rgba(255,255,255,0.12)', borderRadius: 12, overflow: 'hidden' }}>
          {stats.map((s, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div style={{ width: 1, background: 'rgba(255,255,255,0.18)', margin: '10px 0' }} />}
              <div style={{ flex: 1, textAlign: 'center', padding: '10px 2px' }}>
                <div style={{ fontSize: 16, fontWeight: 900 }}>
                  {s.icon} {s.num}<span style={{ fontSize: 10, fontWeight: 700, opacity: 0.9 }}>{s.unit}</span>
                </div>
                <div style={{ fontSize: 9, opacity: 0.8, marginTop: 3 }}>{s.label}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
        {/* single primary CTA */}
        <div style={{
          marginTop: 12, background: GRAD_ORANGE, color: '#fff', borderRadius: 12,
          padding: '15px 0', textAlign: 'center', fontWeight: 800, fontSize: 15.5, boxShadow: GLOW_ORANGE,
        }}>今日の学習を始める →</div>
      </div>
    );
  }
  return (
    <div style={{
      margin: '0 16px', borderRadius: 14, padding: '20px 20px',
      background: '#fff', border: `1.5px dashed ${C.lineDark}`,
      textAlign: 'center',
    }}>
      <div style={{ fontSize: 14, color: C.text, fontWeight: 700, marginBottom: 4 }}>
        あなたの第一志望はどこですか?
      </div>
      <div style={{ fontSize: 11, color: C.muted, marginBottom: 14 }}>
        登録するとカウントダウンが表示されます
      </div>
      <div style={{
        background: C.orange, color: '#fff', borderRadius: 10, padding: '12px 0',
        fontWeight: 800, fontSize: 14,
      }}>志望先を探す →</div>
    </div>
  );
}

function HomeSection({ title, link, children }) {
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '0 16px', marginBottom: 10 }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: C.text }}>{title}</div>
        {link && <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>{link}</div>}
      </div>
      {children}
    </div>
  );
}

function HScroll({ children }) {
  return (
    <div style={{ display: 'flex', gap: 10, padding: '0 16px', overflow: 'hidden' }}>{children}</div>
  );
}

function ResumeCard({ subject, title, meta, kind }) {
  return (
    <div style={{
      flexShrink: 0, width: 220, background: '#fff', borderRadius: 12,
      padding: 12, border: `1px solid ${C.line}`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 6, background: kind === 'video' ? '#FFF1DD' : '#E5F0EA',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {kind === 'video' ? (
            <svg width="14" height="14" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill={C.orange}/></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10" stroke={C.green} strokeWidth="2.4" strokeLinecap="round"/></svg>
          )}
        </div>
        <div style={{ fontSize: 10.5, color: C.muted, fontWeight: 600 }}>{subject}</div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginTop: 8, lineHeight: 1.4 }}>{title}</div>
      <div style={{
        marginTop: 10, height: 4, background: C.line, borderRadius: 2, overflow: 'hidden',
      }}>
        <div style={{ width: '52%', height: '100%', background: C.orange }}/>
      </div>
      <div style={{ marginTop: 6, fontSize: 10.5, color: C.muted }}>{meta}</div>
    </div>
  );
}

function QuizCard({ subject, title, count, dur, diff = 2 }) {
  return (
    <div style={{
      flexShrink: 0, width: 160, background: '#fff', borderRadius: 12,
      padding: 14, border: `1px solid ${C.line}`,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 8, background: '#E5F0EA',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2" stroke={C.green} strokeWidth="1.8" fill="none"/><path d="M8 8h8M8 12h8M8 16h5" stroke={C.green} strokeWidth="1.8" strokeLinecap="round"/></svg>
      </div>
      <div style={{ fontSize: 10, color: C.muted, fontWeight: 600, marginTop: 10 }}>{subject}</div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text, marginTop: 4, lineHeight: 1.4, minHeight: 36 }}>{title}</div>
      <div style={{ fontSize: 10, color: C.muted, marginTop: 8 }}>全{count}問 ・ 約{dur}</div>
      <div style={{ marginTop: 6, display: 'flex', gap: 1.5 }}>
        {[1,2,3,4,5].map(i => (
          <span key={i} style={{ fontSize: 10, color: i <= diff ? C.orange : C.lineDark }}>★</span>
        ))}
      </div>
    </div>
  );
}

function VideoCard({ title, teacher, dur }) {
  return (
    <div style={{ flexShrink: 0, width: 180 }}>
      <div style={{ position: 'relative', width: '100%', height: 100, borderRadius: 10, overflow: 'hidden' }}>
        <ImgPH w="100%" h={100} radius={10} bg="#1E3A2A" color="#3D5A4A" />
        <div style={{
          position: 'absolute', right: 6, bottom: 6, background: 'rgba(0,0,0,0.7)',
          color: '#fff', fontSize: 10, padding: '2px 6px', borderRadius: 4, fontWeight: 600,
        }}>{dur}</div>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill={C.green}/></svg>
          </div>
        </div>
      </div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text, marginTop: 8, lineHeight: 1.4 }}>{title}</div>
      <div style={{ fontSize: 10.5, color: C.muted, marginTop: 3 }}>{teacher}</div>
    </div>
  );
}

function ExamRow({ name, loc, date, days, isLast }) {
  return (
    <div style={{
      padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12,
      borderBottom: isLast ? 'none' : `1px solid ${C.line}`,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{name}</div>
        <div style={{ fontSize: 10.5, color: C.muted, marginTop: 3 }}>{loc} ・ {date}</div>
      </div>
      <div style={{
        background: days <= 30 ? '#FFF1DD' : '#EFEDE3',
        color: days <= 30 ? C.orangeDeep : C.muted,
        padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700,
      }}>あと{days}日</div>
    </div>
  );
}

function S04_Home({ registered = true, hasHistory = true }) {
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      {/* header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '4px 20px 16px',
      }}>
        <div>
          <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>こんにちは 👋</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: C.text }}>りょうすけ さん</div>
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: 18, background: '#fff',
          border: `1px solid ${C.line}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z" stroke={C.muted} strokeWidth="1.6" fill="none"/><path d="M19.4 12c0 .5-.04 1-.13 1.5l2.1 1.6-2 3.5-2.5-1c-.8.6-1.7 1.05-2.7 1.3L13.7 22h-3.4l-.4-2.6a7.4 7.4 0 01-2.7-1.3l-2.5 1-2-3.5 2.1-1.6a7.4 7.4 0 010-3l-2.1-1.6 2-3.5 2.5 1c.8-.6 1.7-1.05 2.7-1.3L10.3 2h3.4l.4 2.6c1 .25 1.9.7 2.7 1.3l2.5-1 2 3.5-2.1 1.6c.09.5.13 1 .13 1.5z" stroke={C.muted} strokeWidth="1.6" fill="none"/></svg>
        </div>
      </div>

      <div style={{ paddingBottom: 100 }}>
        <HomeHero registered={registered} />
        {hasHistory && <DailyBriefCard />}

        {hasHistory && (
          <HomeSection title="続きから">
            <HScroll>
              <ResumeCard subject="数的処理" title="確率・場合の数" meta="最終学習: 昨日" kind="quiz" />
              <ResumeCard subject="数的推理 第5回" title="松浦先生の本格講義" meta="30:42 / 60:15" kind="video" />
              <ResumeCard subject="文章理解" title="現代文の読解" meta="3日前" kind="quiz" />
            </HScroll>
          </HomeSection>
        )}

        <HomeSection title="今日のおすすめの問題">
          <HScroll>
            <QuizCard subject="数的処理" title="速さの基礎" count={15} dur="20分" diff={2} />
            <QuizCard subject="文章理解" title="現代文 標準" count={12} dur="25分" diff={3} />
            <QuizCard subject="人文科学" title="日本史 近代" count={20} dur="30分" diff={2} />
            <QuizCard subject="社会科学" title="憲法 基本" count={10} dur="15分" diff={1} />
          </HScroll>
        </HomeSection>

        <HomeSection title="講師に相談">
          <div style={{
            margin: '0 16px', background: '#fff', borderRadius: 16,
            border: `1px solid ${C.line}`, overflow: 'hidden',
          }}>
            {/* teachers — 顔と実名で信頼をつくる */}
            <div style={{ padding: '16px 16px 0', display: 'flex', gap: 10 }}>
              {[
                { ini: '松', name: '松浦先生', role: '数的処理担当 ・ 指導歴12年' },
                { ini: '中', name: '中條先生', role: '文章理解担当 ・ 元消防士' },
              ].map((t) => (
                <div key={t.ini} style={{
                  flex: 1, display: 'flex', alignItems: 'center', gap: 9,
                  background: C.bg, borderRadius: 12, padding: '10px 11px',
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 19, background: C.green, flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: 15, fontWeight: 800,
                  }}>{t.ini}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 800, color: C.text }}>{t.name}</div>
                    <div style={{ fontSize: 9, color: C.muted, marginTop: 2, lineHeight: 1.4 }}>{t.role}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* track record — 実績の数字 */}
            <div style={{ display: 'flex', padding: '12px 16px', gap: 0 }}>
              {[
                { num: '312', unit: '名', label: '2025年度 合格者' },
                { num: '96', unit: '%', label: '受講満足度' },
                { num: '無料', unit: '', label: '相談・体験' },
              ].map((s, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <div style={{ width: 1, background: C.line, margin: '4px 0' }} />}
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ fontSize: 17, fontWeight: 900, color: C.green }}>{s.num}<span style={{ fontSize: 10, fontWeight: 700 }}>{s.unit}</span></div>
                    <div style={{ fontSize: 8.5, color: C.muted, marginTop: 2 }}>{s.label}</div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            {/* CTA */}
            <div style={{ padding: '0 16px 16px' }}>
              <div style={{
                background: '#06C755', color: '#fff', borderRadius: 12, padding: '13px 0',
                textAlign: 'center', fontWeight: 800, fontSize: 13.5,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.6 1.6 4.9 4 6.4V21l3.5-2c.8.1 1.6.2 2.5.2 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>
                LINEで無料相談する
              </div>
              <div style={{ textAlign: 'center', fontSize: 10, color: C.muted, marginTop: 8 }}>個別指導の無料体験も受付中 ・ 勧誘なし</div>
            </div>
          </div>
        </HomeSection>
      </div>
      <TabBar active="home" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 05: Quiz tab
// ─────────────────────────────────────────────────────────────
function S05_Quiz() {
  const subjects = ['すべて', '数的処理', '文章理解', '自然科学', '人文科学', '社会科学'];
  const modes = [
    { title: '基礎学習', sub: '単元ごとに問題を解く', icon: '📚', count: '120問題集' },
    { title: 'ランダム学習', sub: '全問題からランダム出題', icon: '🎲', count: '2,340問' },
    { title: '小テスト', sub: '10問テスト形式', icon: '📝', count: '所要時間 約15分' },
    { title: '過去問', sub: '年度・自治体別', icon: '🗂', count: '480回分' },
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      <div style={{ padding: '4px 20px 12px' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>問題演習</div>
      </div>
      {/* subject tabs */}
      <div style={{ display: 'flex', gap: 7, padding: '0 16px', overflow: 'hidden' }}>
        {subjects.map((s, i) => (
          <div key={s} style={{
            padding: '7px 13px', borderRadius: 999, fontSize: 12, fontWeight: 600,
            background: i === 0 ? C.green : '#fff',
            color: i === 0 ? '#fff' : C.muted,
            border: i === 0 ? 'none' : `1px solid ${C.line}`,
            whiteSpace: 'nowrap',
          }}>{s}</div>
        ))}
      </div>
      {/* mode cards */}
      <div style={{ padding: '20px 16px 100px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {modes.map((m, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 14, padding: 16,
            border: `1px solid ${C.line}`, minHeight: 140,
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10, background: '#E5F0EA',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
            }}>{m.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: C.text, marginTop: 14 }}>{m.title}</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 4, lineHeight: 1.5, flex: 1 }}>{m.sub}</div>
            <div style={{ fontSize: 10.5, color: C.green, fontWeight: 700, marginTop: 10 }}>{m.count}</div>
          </div>
        ))}
      </div>
      {/* recent series */}
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 10 }}>最近解いた問題集</div>
        <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          {['数的処理 - 確率', '文章理解 - 現代文'].map((t, i) => (
            <div key={t} style={{
              padding: '12px 14px', display: 'flex', alignItems: 'center',
              borderBottom: i === 0 ? `1px solid ${C.line}` : 'none',
            }}>
              <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: C.text }}>{t}</div>
              <div style={{ fontSize: 11, color: C.muted, marginRight: 8 }}>進捗 64%</div>
              <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={C.muted} strokeWidth="1.6" fill="none" strokeLinecap="round"/></svg>
            </div>
          ))}
        </div>
      </div>
      <TabBar active="quiz" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 06: Video tab
// ─────────────────────────────────────────────────────────────
function S06_Video() {
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      <div style={{ padding: '4px 20px 14px' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>動画</div>
      </div>
      <div style={{ padding: '0 16px' }}>
        <div style={{
          background: '#fff', borderRadius: 10, padding: '11px 14px',
          border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" stroke={C.muted} strokeWidth="2" fill="none"/><path d="M20 20l-3-3" stroke={C.muted} strokeWidth="2" strokeLinecap="round"/></svg>
          <span style={{ color: '#B5B2A8', fontSize: 13 }}>動画タイトル・講師名で検索</span>
        </div>
      </div>
      <div style={{ paddingBottom: 100 }}>
        <HomeSection title="3ヶ月で合格するロードマップ">
          <HScroll>
            <VideoCard title="第1回 オリエンテーション" teacher="松浦先生" dur="08:20" />
            <VideoCard title="第2回 数的処理の基本" teacher="松浦先生" dur="22:14" />
            <VideoCard title="第3回 文章理解" teacher="中條先生" dur="18:50" />
            <VideoCard title="第4回 専門科目" teacher="中條先生" dur="25:30" />
          </HScroll>
        </HomeSection>
        <HomeSection title="数的処理シリーズ">
          <HScroll>
            <VideoCard title="判断推理 入門" teacher="松浦先生" dur="15:45" />
            <VideoCard title="数的推理 第1回" teacher="松浦先生" dur="20:10" />
            <VideoCard title="資料解釈" teacher="松浦先生" dur="14:20" />
          </HScroll>
        </HomeSection>
        <HomeSection title="次回のYouTubeライブ">
          <div style={{
            margin: '0 16px', background: '#fff', borderRadius: 14,
            padding: 16, border: `1px solid ${C.line}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                background: '#FF0033', color: '#fff', fontSize: 10, fontWeight: 800,
                padding: '3px 7px', borderRadius: 4, letterSpacing: 1,
              }}>LIVE 予定</div>
              <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>4月28日(火) 20:00</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginTop: 10, lineHeight: 1.5 }}>
              松浦先生の数的処理 直前対策ライブ
            </div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>松浦先生</div>
            <div style={{
              marginTop: 12, background: C.orange, color: '#fff', borderRadius: 8,
              padding: '10px 0', textAlign: 'center', fontWeight: 700, fontSize: 13,
            }}>予定に追加</div>
          </div>
        </HomeSection>
      </div>
      <TabBar active="video" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 07: News tab
// ─────────────────────────────────────────────────────────────
// YouTube latest-video card (horizontal scroll) — pulls from the 3 channels
const YT_CH_COLORS = {
  '東消塾': '#D7261E',          // fire red
  '警志塾': '#1D4ED8',          // police blue
  '令和式オンライン予備校': C.green,
};
function YouTubeCard({ ch, title, dur, ago, fresh }) {
  const chColor = YT_CH_COLORS[ch] || C.green;
  return (
    <div style={{
      flexShrink: 0, width: 200, background: '#fff', borderRadius: 14,
      border: `1px solid ${C.line}`, overflow: 'hidden', position: 'relative',
    }}>
      {/* thumbnail */}
      <div style={{ position: 'relative', height: 110 }}>
        <ImgPH w="100%" h={110} radius={0} bg="#1E3A2A" color="#3D5A4A" />
        {/* YouTube play button */}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{
            width: 40, height: 28, borderRadius: 8, background: '#FF0033',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="13" height="13" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg>
          </div>
        </div>
        {fresh && (
          <div style={{
            position: 'absolute', top: 8, left: 8, background: '#FF0033', color: '#fff',
            fontSize: 8.5, fontWeight: 800, padding: '2px 6px', borderRadius: 4, letterSpacing: 0.5,
          }}>NEW</div>
        )}
        <div style={{
          position: 'absolute', right: 6, bottom: 6, background: 'rgba(0,0,0,0.75)',
          color: '#fff', fontSize: 9.5, padding: '2px 6px', borderRadius: 4, fontWeight: 600,
        }}>{dur}</div>
      </div>
      {/* meta */}
      <div style={{ padding: '10px 12px 12px' }}>
        <div style={{
          display: 'inline-block', fontSize: 9, fontWeight: 800, color: '#fff',
          background: chColor, borderRadius: 4, padding: '2px 7px',
        }}>{ch}</div>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginTop: 6, lineHeight: 1.4, minHeight: 34 }}>{title}</div>
        <div style={{ fontSize: 9.5, color: C.muted, marginTop: 5 }}>{ago}</div>
      </div>
    </div>
  );
}

// Blog/column article row
function ArticleRow({ cat, title, meta, accent = C.green }) {
  return (
    <div style={{
      background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`,
      padding: 12, display: 'flex', gap: 12, alignItems: 'center',
    }}>
      <ImgPH w={64} h={64} radius={10} bg="#EFEDE3" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          display: 'inline-block', background: accent === C.green ? '#E5F0EA' : '#FFF1DD',
          color: accent, fontSize: 9.5, fontWeight: 800, padding: '2px 8px', borderRadius: 4,
        }}>{cat}</div>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.text, marginTop: 6, lineHeight: 1.4 }}>{title}</div>
        <div style={{ fontSize: 10, color: C.muted, marginTop: 5 }}>{meta}</div>
      </div>
    </div>
  );
}

function S07_News() {
  const news = [
    { type: 'live', title: '明日20時、松浦先生のライブ講義開催', time: '今日 12:30', unread: true },
    { type: 'reminder', title: '試験まで残り47日。今日は数的5問', time: '今日 09:00', unread: true },
    { type: 'info', title: 'アプリv1.2.0のお知らせ', time: '昨日', unread: false },
  ];
  const colors = { live: '#FF0033', reminder: C.green, info: C.orange };
  const labels = { live: 'ライブ', reminder: '学習', info: 'お知らせ' };
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      <div style={{ padding: '4px 20px 10px' }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>コンテンツ</div>
      </div>
      {/* segmented toggle */}
      <div style={{ padding: '0 16px 14px' }}>
        <div style={{
          background: '#EFEDE3', borderRadius: 10, padding: 3, display: 'flex',
        }}>
          {['コンテンツ', 'お知らせ'].map((t, i) => (
            <div key={t} style={{
              flex: 1, textAlign: 'center', padding: '7px 0', borderRadius: 8,
              fontSize: 12.5, fontWeight: 700,
              background: i === 0 ? '#fff' : 'transparent',
              color: i === 0 ? C.green : C.muted,
              boxShadow: i === 0 ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            }}>{t}{i === 1 && <span style={{ color: C.orange, marginLeft: 4 }}>●</span>}</div>
          ))}
        </div>
      </div>

      <div style={{ paddingBottom: 100 }}>
        {/* Featured pickup */}
        <div style={{ padding: '0 16px' }}>
          <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.line}`, background: '#fff' }}>
            <div style={{ position: 'relative', height: 132 }}>
              <ImgPH w="100%" h={132} radius={0} bg="#1E3A2A" color="#3D5A4A" />
              <div style={{
                position: 'absolute', top: 12, left: 12, background: C.orange, color: '#fff',
                fontSize: 10, fontWeight: 800, padding: '3px 9px', borderRadius: 5, letterSpacing: 1,
              }}>PICK UP</div>
            </div>
            <div style={{ padding: 14 }}>
              <div style={{ fontSize: 14.5, fontWeight: 800, color: C.text, lineHeight: 1.5 }}>
                【合格者インタビュー】働きながら半年で東京消防庁に合格した勉強法
              </div>
              <div style={{ fontSize: 10.5, color: C.muted, marginTop: 8 }}>ブログ ・ 8分で読める ・ 2日前</div>
            </div>
          </div>
        </div>

        {/* YouTube latest videos */}
        <HomeSection title="▶️ YouTube 最新動画" link="すべて →">
          {/* channel filter chips */}
          <div style={{ display: 'flex', gap: 7, padding: '0 16px 10px', overflow: 'hidden' }}>
            {['すべて', '東消塾', '警志塾', '令和式オンライン予備校'].map((c, i) => (
              <div key={c} style={{
                padding: '6px 12px', borderRadius: 999, fontSize: 11, fontWeight: 700,
                background: i === 0 ? C.green : '#fff',
                color: i === 0 ? '#fff' : C.muted,
                border: i === 0 ? 'none' : `1px solid ${C.line}`,
                whiteSpace: 'nowrap',
              }}>{c}</div>
            ))}
          </div>
          <HScroll>
            <YouTubeCard ch="東消塾" title="【2026年度】東京消防庁の出題傾向を徹底分析" dur="16:42" ago="3時間前" fresh />
            <YouTubeCard ch="令和式オンライン予備校" title="数的処理が苦手な人へ。解き方の型5選" dur="12:08" ago="昨日" fresh />
            <YouTubeCard ch="警志塾" title="警察官採用試験 面接で落ちる人の共通点" dur="21:30" ago="2日前" />
            <YouTubeCard ch="東消塾" title="消防士の1日密着！現役隊員インタビュー" dur="18:55" ago="4日前" />
            <YouTubeCard ch="令和式オンライン予備校" title="判断推理 入門 第1回" dur="25:10" ago="5日前" />
          </HScroll>
        </HomeSection>

        {/* Blog */}
        <HomeSection title="📝 ブログ・コラム" link="すべて →">
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <ArticleRow cat="勉強法" title="数的処理が苦手な人の共通点と克服法" meta="松浦先生 ・ 6分 ・ 昨日" />
            <ArticleRow cat="試験情報" title="2026年度 特別区の出題傾向まとめ" meta="編集部 ・ 5分 ・ 3日前" accent={C.orange} />
            <ArticleRow cat="面接対策" title="面接カードの書き方 完全ガイド" meta="中條先生 ・ 10分 ・ 5日前" />
          </div>
        </HomeSection>

        {/* compact LINE banner */}
        <div style={{ padding: '20px 16px 0' }}>
          <LineConsultBanner />
        </div>

        {/* お知らせ section */}
        <HomeSection title="お知らせ" link="すべて →">
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            {news.map((it, i) => (
              <div key={i} style={{
                background: '#fff', borderRadius: 12, padding: 13,
                border: `1px solid ${C.line}`, display: 'flex', gap: 11,
                opacity: it.unread ? 1 : 0.7, alignItems: 'center',
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: 4, background: it.unread ? C.orange : 'transparent',
                  flexShrink: 0,
                }}/>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{
                      background: colors[it.type], color: '#fff', fontSize: 9, fontWeight: 700,
                      padding: '2px 7px', borderRadius: 3, letterSpacing: 0.5,
                    }}>{labels[it.type]}</div>
                    <div style={{ fontSize: 9.5, color: C.muted }}>{it.time}</div>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: C.text, lineHeight: 1.4 }}>{it.title}</div>
                </div>
              </div>
            ))}
          </div>
        </HomeSection>
      </div>
      <TabBar active="news" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// LINE consultation banner — shared between S08 / S09
// ─────────────────────────────────────────────────────────────
function LineConsultBanner({ compact = false }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #06C755 0%, #04A746 100%)',
      borderRadius: 12, padding: compact ? '10px 12px' : '12px 14px',
      display: 'flex', alignItems: 'center', gap: 10,
      boxShadow: '0 2px 6px rgba(6,199,85,0.22)',
    }}>
      <div style={{
        width: 34, height: 34, borderRadius: 9, background: 'rgba(255,255,255,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.6 1.6 4.9 4 6.4V21l3.5-2c.8.1 1.6.2 2.5.2 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff', lineHeight: 1.4 }}>
          直接講師に相談する
        </div>
        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.9)', marginTop: 2, lineHeight: 1.5 }}>
          公式LINEから無料で個別相談
        </div>
      </div>
      <div style={{
        background: '#fff', color: '#06C755', borderRadius: 999,
        padding: '6px 11px', fontSize: 10.5, fontWeight: 800,
      }}>
        相談 →
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 08: Quiz solving (with answer revealed state)
// ─────────────────────────────────────────────────────────────
function S08_QuizSolve() {
  const opts = [
    { id: 1, text: '時速 60km', state: 'wrong' },
    { id: 2, text: '時速 72km', state: 'correct' },
    { id: 3, text: '時速 80km', state: '' },
    { id: 4, text: '時速 96km', state: '' },
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      {/* top */}
      <div style={{
        height: 52, display: 'flex', alignItems: 'center',
        padding: '0 16px', background: '#fff',
        borderBottom: `1px solid ${C.line}`,
      }}>
        <svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke={C.text} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        <div style={{ flex: 1, padding: '0 14px' }}>
          <div style={{ height: 6, background: C.line, borderRadius: 3, overflow: 'hidden' }}>
            <div style={{ width: '20%', height: '100%', background: C.green }}/>
          </div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 4, textAlign: 'right', fontWeight: 600 }}>3 / 15問</div>
        </div>
        <svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 011 1v18l-7-4-7 4V4a1 1 0 011-1z" stroke={C.text} strokeWidth="1.8" fill={C.orange} strokeLinejoin="round"/></svg>
      </div>
      {/* question */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 11, color: C.green, fontWeight: 700, letterSpacing: 1 }}>数的処理 ・ 速さの基礎</div>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 4,
            background: '#FFF1DD', borderRadius: 999, padding: '4px 10px',
          }}>
            <Flame size={13} />
            <span style={{ fontSize: 11, fontWeight: 800, color: C.orangeDeep }}>3問連続正解</span>
          </div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginTop: 10, lineHeight: 1.7 }}>
          A町からB町までの距離は120kmである。<br/>
          太郎さんは行きは時速60kmで運転し、帰りは時速90kmで戻った。<br/>
          往復の平均速度として正しいものはどれか。
        </div>
        {/* options */}
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 9 }}>
          {opts.map(o => {
            const isC = o.state === 'correct';
            const isW = o.state === 'wrong';
            return (
              <div key={o.id} style={{
                background: isC ? '#E5F4EB' : isW ? '#FDECEC' : '#fff',
                border: `1.5px solid ${isC ? C.green : isW ? '#D45050' : C.line}`,
                borderRadius: 10, padding: '13px 14px',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 24, height: 24, borderRadius: 12,
                  background: isC ? C.green : isW ? '#D45050' : '#fff',
                  border: isC || isW ? 'none' : `1.5px solid ${C.lineDark}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: 11, fontWeight: 800,
                }}>
                  {isC ? '✓' : isW ? '✕' : o.id}
                </div>
                <div style={{ fontSize: 13.5, color: C.text, fontWeight: isC ? 700 : 500 }}>{o.text}</div>
              </div>
            );
          })}
        </div>
        {/* explanation card */}
        <div style={{
          marginTop: 18, background: '#FFF8EC', borderRadius: 12,
          padding: 14, border: `1px solid ${C.orange}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              background: C.orange, color: '#fff', borderRadius: 4,
              padding: '2px 8px', fontSize: 10, fontWeight: 800, letterSpacing: 1,
            }}>解説</div>
            <div style={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>正解率: 62%</div>
            <div style={{ flex: 1 }} />
            <div style={{
              background: C.green, color: '#fff', borderRadius: 999,
              padding: '3px 10px', fontSize: 11, fontWeight: 800,
            }}>+10 pt</div>
          </div>
          <div style={{ fontSize: 12, color: C.text, marginTop: 10, lineHeight: 1.7 }}>
            往復の平均速度は調和平均で求める。<br/>
            2 × 60 × 90 ÷ (60 + 90) = 72 km/h
          </div>
          <div style={{
            marginTop: 12, background: C.green, color: '#fff', borderRadius: 8,
            padding: '11px 0', textAlign: 'center', fontWeight: 700, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg>
            解説動画を見る (3:42)
          </div>
        </div>
        {/* LINE consult banner */}
        <div style={{ marginTop: 16 }}>
          <LineConsultBanner />
        </div>
      </div>
      {/* bottom button */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        background: '#fff', borderTop: `1px solid ${C.line}`,
        padding: '14px 20px 28px',
      }}>
        <div style={{
          background: GRAD_ORANGE, color: '#fff', borderRadius: 12, padding: '15px 0',
          textAlign: 'center', fontWeight: 800, fontSize: 15, boxShadow: GLOW_ORANGE,
        }}>次の問題へ →</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 09: Video player
// ─────────────────────────────────────────────────────────────
function S09_Video() {
  return (
    <div style={{ width: '100%', height: '100%', background: '#000', position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots dark />
      {/* video area */}
      <div style={{ position: 'relative', width: '100%', height: 230, background: '#0F1F18' }}>
        <ImgPH w="100%" h={230} radius={0} bg="#0F1F18" color="#1F3A2A" />
        {/* play */}
        <div style={{
          position: 'absolute', inset: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 28, background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg>
          </div>
        </div>
        {/* close */}
        <div style={{ position: 'absolute', top: 14, left: 14 }}>
          <svg width="26" height="26" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6l-12 12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
        </div>
        {/* controls */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 14 }}>
          <div style={{ height: 3, background: 'rgba(255,255,255,0.3)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ width: '32%', height: '100%', background: C.orange }}/>
          </div>
          <div style={{
            marginTop: 8, display: 'flex', justifyContent: 'space-between',
            color: '#fff', fontSize: 11, fontWeight: 600,
          }}>
            <span>04:12</span>
            <div style={{ display: 'flex', gap: 18 }}>
              <span>1.0×</span>
              <span>字幕</span>
              <span>⛶</span>
            </div>
            <span>12:34</span>
          </div>
        </div>
      </div>
      {/* meta */}
      <div style={{ background: '#fff', padding: '18px 20px 0' }}>
        <div style={{ fontSize: 11, color: C.green, fontWeight: 700, letterSpacing: 1 }}>数的推理 シリーズ</div>
        <div style={{ fontSize: 17, fontWeight: 800, color: C.text, marginTop: 8, lineHeight: 1.4 }}>
          数的推理 第3回 - 速さの基本
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 16, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 800 }}>松</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>松浦先生</div>
            <div style={{ fontSize: 10.5, color: C.muted }}>数的処理担当</div>
          </div>
          <div style={{
            background: C.green, color: '#fff', borderRadius: 999,
            padding: '7px 14px', fontSize: 11, fontWeight: 700,
          }}>+ 保存</div>
        </div>
        {/* description */}
        <div style={{ fontSize: 12, color: C.muted, marginTop: 14, lineHeight: 1.7 }}>
          速さ・時間・距離の関係をシンプルな図解で解説。<br/>
          公務員試験頻出の調和平均パターンも一緒に。
        </div>
      </div>
      {/* related */}
      <div style={{ background: '#fff', paddingTop: 20, paddingBottom: 30 }}>
        <div style={{ padding: '0 20px', fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 12 }}>関連動画</div>
        <HScroll>
          <VideoCard title="数的推理 第4回 - 距離と時間" teacher="松浦先生" dur="14:20" />
          <VideoCard title="判断推理 入門" teacher="松浦先生" dur="15:45" />
          <VideoCard title="速さの応用問題" teacher="松浦先生" dur="11:10" />
        </HScroll>
        {/* LINE consult banner */}
        <div style={{ padding: '20px 16px 0' }}>
          <LineConsultBanner />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 10: Schedule list
// ─────────────────────────────────────────────────────────────
function S10_Schedule() {
  const exams = [
    { name: '東京都 I類B', loc: '東京都', date: '2026年5月10日', deadline: '4月20日', days: 11, mark: false },
    { name: '特別区 I類', loc: '23区', date: '2026年5月3日', deadline: '4月10日', days: 4, mark: true },
    { name: '東京消防庁 I類', loc: '東京都', date: '2026年6月15日', deadline: '5月20日', days: 47, mark: true },
    { name: '神奈川県 I種', loc: '神奈川県', date: '2026年6月22日', deadline: '5月25日', days: 54, mark: false },
    { name: '横浜市 大学卒程度', loc: '横浜市', date: '2026年6月15日', deadline: '5月18日', days: 47, mark: false },
    { name: '国家一般職', loc: '国家公務員', date: '2026年6月7日', deadline: '4月20日', days: 39, mark: false },
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      <TopBar title="試験スケジュール" />
      <div style={{ padding: 16 }}>
        <div style={{
          background: '#fff', borderRadius: 10, padding: '11px 14px',
          border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" stroke={C.muted} strokeWidth="2" fill="none"/><path d="M20 20l-3-3" stroke={C.muted} strokeWidth="2" strokeLinecap="round"/></svg>
          <span style={{ color: '#B5B2A8', fontSize: 13 }}>試験名・自治体名で検索</span>
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 7, overflow: 'hidden' }}>
          {['すべて', '国家', '地方', '警察', '消防'].map((c, i) => (
            <div key={c} style={{
              padding: '6px 12px', borderRadius: 999, fontSize: 11.5, fontWeight: 600,
              background: i === 0 ? C.green : '#fff',
              color: i === 0 ? '#fff' : C.muted,
              border: i === 0 ? 'none' : `1px solid ${C.line}`,
              whiteSpace: 'nowrap',
            }}>{c}</div>
          ))}
        </div>
      </div>
      <div style={{ padding: '0 16px 30px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {exams.map((e, i) => (
          <div key={i} style={{
            background: '#fff', borderRadius: 12, padding: 14,
            border: `1px solid ${C.line}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: C.text }}>{e.name}</div>
                <div style={{ fontSize: 10.5, color: C.muted, marginTop: 3 }}>{e.loc}</div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M6 3h12a1 1 0 011 1v18l-7-4-7 4V4a1 1 0 011-1z" 
                  stroke={e.mark ? C.orange : C.lineDark} strokeWidth="1.8" 
                  fill={e.mark ? C.orange : 'none'} strokeLinejoin="round"/>
              </svg>
            </div>
            <div style={{
              marginTop: 12, padding: '10px 0 0', borderTop: `1px solid ${C.line}`,
              display: 'flex', gap: 16,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 9.5, color: C.muted, fontWeight: 600 }}>試験日</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginTop: 2 }}>{e.date}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 9.5, color: C.muted, fontWeight: 600 }}>申込締切</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: C.text, marginTop: 2 }}>{e.deadline}</div>
              </div>
              <div style={{
                background: e.days <= 30 ? '#FFF1DD' : '#EFEDE3',
                color: e.days <= 30 ? C.orangeDeep : C.muted,
                padding: '5px 11px', borderRadius: 999,
                fontSize: 11, fontWeight: 700, alignSelf: 'center',
              }}>あと{e.days}日</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 11: Exam detail
// ─────────────────────────────────────────────────────────────
function S11_ExamDetail() {
  const dates = [
    { label: '申込開始', val: '2026年4月15日' },
    { label: '申込締切', val: '2026年5月20日' },
    { label: '一次試験', val: '2026年6月15日', em: true },
    { label: '二次試験', val: '2026年7月10日 〜 7月25日' },
    { label: '最終結果発表', val: '2026年8月15日' },
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      {/* hero */}
      <div style={{
        background: GRAD_GREEN,
        color: '#fff', padding: '0 20px 22px',
      }}>
        <div style={{ height: 52, display: 'flex', alignItems: 'center' }}>
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div style={{ flex: 1 }}/>
          <svg width="20" height="20" viewBox="0 0 24 24"><path d="M6 3h12a1 1 0 011 1v18l-7-4-7 4V4a1 1 0 011-1z" stroke="#fff" strokeWidth="1.8" fill={C.orange} strokeLinejoin="round"/></svg>
        </div>
        <div style={{ fontSize: 11, opacity: 0.85, letterSpacing: 1 }}>東京都・消防</div>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 6 }}>東京消防庁 I類</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 14 }}>
          <span style={{ fontSize: 11, opacity: 0.85 }}>試験まで</span>
          <span style={{ fontSize: 36, fontWeight: 900, color: HILITE, letterSpacing: -1, lineHeight: 1, textShadow: HILITE_SHADOW }}>47</span>
          <span style={{ fontSize: 13, fontWeight: 700 }}>日</span>
        </div>
      </div>
      <div style={{ padding: '20px 16px 40px' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 10 }}>主要日程</div>
        <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          {dates.map((d, i) => (
            <div key={i} style={{
              padding: '14px 16px', display: 'flex', alignItems: 'center',
              borderBottom: i === dates.length - 1 ? 'none' : `1px solid ${C.line}`,
              background: d.em ? '#FFF8EC' : 'transparent',
            }}>
              <div style={{ fontSize: 11.5, color: C.muted, fontWeight: 600, width: 100 }}>{d.label}</div>
              <div style={{ flex: 1, fontSize: 12.5, fontWeight: d.em ? 800 : 600, color: d.em ? C.orangeDeep : C.text }}>{d.val}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginTop: 24, marginBottom: 10 }}>試験情報</div>
        <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`, padding: '8px 0' }}>
          {[
            ['受験資格', '22歳以上 30歳未満 ・ 大学卒業程度'],
            ['試験会場', '東京都内の指定会場'],
            ['試験科目', '教養・専門・論文・体力検査'],
            ['過去倍率', '約4.2倍 (2025年度)'],
          ].map(([k, v], i, arr) => (
            <div key={i} style={{
              padding: '11px 16px',
              borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${C.line}`,
            }}>
              <div style={{ fontSize: 10.5, color: C.muted, fontWeight: 600 }}>{k}</div>
              <div style={{ fontSize: 12.5, color: C.text, marginTop: 3 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 18, background: '#fff', borderRadius: 10,
          padding: '13px 16px', border: `1px solid ${C.line}`,
          display: 'flex', alignItems: 'center', gap: 8,
        }}>
          <div style={{ flex: 1, fontSize: 12.5, fontWeight: 600, color: C.green }}>公式情報サイトで詳細を見る</div>
          <svg width="14" height="14" viewBox="0 0 24 24"><path d="M14 5h5v5M19 5l-9 9M5 5h5M5 5v14h14v-5" stroke={C.green} strokeWidth="1.8" fill="none" strokeLinecap="round"/></svg>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 12: Settings
// ─────────────────────────────────────────────────────────────
function S12_Settings() {
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots />
      <TopBar title="設定" />
      <div style={{ padding: '20px 16px' }}>
        {/* current goal */}
        <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, padding: '0 4px 8px', letterSpacing: 0.5 }}>志望先</div>
        <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center' }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>東京消防庁 I類</div>
              <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>2026年6月15日</div>
            </div>
            <div style={{ fontSize: 12, color: C.green, fontWeight: 700 }}>変更</div>
          </div>
        </div>

        <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, padding: '20px 4px 8px', letterSpacing: 0.5 }}>通知</div>
        <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          {[
            { label: '学習リマインダー', sub: '週1〜2回', on: true },
            { label: 'YouTubeライブ告知', sub: '月1〜2回', on: true },
            { label: 'お知らせ全般', sub: 'アップデート情報など', on: false },
          ].map((it, i, arr) => (
            <div key={i} style={{
              padding: '14px 16px', display: 'flex', alignItems: 'center',
              borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${C.line}`,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{it.label}</div>
                <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>{it.sub}</div>
              </div>
              <div style={{
                width: 44, height: 26, borderRadius: 13, background: it.on ? C.green : '#D8D5C9',
                position: 'relative', flexShrink: 0,
              }}>
                <div style={{
                  position: 'absolute', top: 2, left: it.on ? 20 : 2,
                  width: 22, height: 22, borderRadius: 11, background: '#fff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                }}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 11, color: C.muted, fontWeight: 700, padding: '20px 4px 8px', letterSpacing: 0.5 }}>サポート</div>
        <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          {[
            { label: '公式LINEに登録', icon: 'line' },
            { label: 'お問い合わせ', icon: 'mail' },
            { label: 'このアプリについて', sub: 'v1.0.0', icon: 'info' },
            { label: '利用規約', icon: 'doc' },
            { label: 'プライバシーポリシー', icon: 'doc' },
          ].map((it, i, arr) => (
            <div key={i} style={{
              padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12,
              borderBottom: i === arr.length - 1 ? 'none' : `1px solid ${C.line}`,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{it.label}</div>
                {it.sub && <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>{it.sub}</div>}
              </div>
              <svg width="8" height="14" viewBox="0 0 8 14"><path d="M1 1l6 6-6 6" stroke={C.muted} strokeWidth="1.6" fill="none" strokeLinecap="round"/></svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 13: League (weekly ranking)
// ─────────────────────────────────────────────────────────────
function S13_League() {
  const rows = [
    { rank: 1, name: 'ハヤテ', pt: 540, tag: '東京消防庁', pref: '東京' },
    { rank: 2, name: 'りく', pt: 420, tag: '東京消防庁', pref: '埼玉' },
    { rank: 3, name: 'みなと', pt: 300, tag: '特別区', pref: '千葉' },
    { rank: 4, name: 'あなた', pt: 240, tag: '東京消防庁', pref: '福岡', me: true },
    { rank: 5, name: 'そうた', pt: 220, tag: '東京消防庁', pref: '東京' },
    { rank: 6, name: 'ゆい', pt: 180, tag: '横浜市', pref: '神奈川' },
    { rank: 7, name: 'かいと', pt: 150, tag: '特別区', pref: '大阪' },
    { rank: 8, name: 'あおい', pt: 110, tag: '東京消防庁', pref: '北海道' },
    { rank: 9, name: 'れん', pt: 80, tag: '神奈川県', pref: '愛知' },
  ];
  const medal = { 1: '🥇', 2: '🥈', 3: '🥉' };
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots dark />
      {/* hero */}
      <div style={{
        background: GRAD_GREEN,
        color: '#fff', padding: '8px 20px 20px', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', right: -20, top: -10, fontSize: 120, opacity: 0.12 }}>🏆</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 36 }}>🏆</div>
          <div>
            <div style={{ fontSize: 19, fontWeight: 900 }}>今日のランキング</div>
            <div style={{ fontSize: 11, opacity: 0.85, marginTop: 2 }}>今日の参加者 132人 ・ 毎日0時にリセット</div>
          </div>
        </div>
        <div style={{
          marginTop: 14, display: 'flex', gap: 8,
        }}>
          <div style={{
            flex: 1, background: 'rgba(255,255,255,0.12)', borderRadius: 10, padding: '9px 12px',
          }}>
            <div style={{ fontSize: 10, opacity: 0.8 }}>今日のあなた</div>
            <div style={{ fontSize: 18, fontWeight: 900, marginTop: 2 }}>4<span style={{ fontSize: 11, fontWeight: 700 }} > 位</span><span style={{ fontSize: 11, fontWeight: 700, opacity: 0.75 }}> /132人</span></div>
          </div>
          <div style={{
            flex: 1, background: 'rgba(255,255,255,0.12)', borderRadius: 10, padding: '9px 12px',
          }}>
            <div style={{ fontSize: 10, opacity: 0.8 }}>集計リセットまで</div>
            <div style={{ fontSize: 18, fontWeight: 900, marginTop: 2, color: HILITE, textShadow: HILITE_SHADOW }}>8<span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>時間 </span>24<span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>分</span></div>
          </div>
        </div>
      </div>

      {/* scope toggle — 全国 / 都道府県別 */}
      <div style={{ padding: '12px 16px 0' }}>
        <div style={{ background: '#EFEDE3', borderRadius: 10, padding: 3, display: 'flex' }}>
          {['全国', '福岡県'].map((t, i) => (
            <div key={t} style={{
              flex: 1, textAlign: 'center', padding: '7px 0', borderRadius: 8,
              fontSize: 12.5, fontWeight: 700,
              background: i === 0 ? '#fff' : 'transparent',
              color: i === 0 ? C.green : C.muted,
              boxShadow: i === 0 ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            }}>{t}</div>
          ))}
        </div>
      </div>

      {/* ranking list */}
      <div style={{ padding: '12px 16px 100px', overflow: 'auto', maxHeight: 470 }}>
        <div style={{ background: '#fff', borderRadius: 14, border: `1px solid ${C.line}`, overflow: 'hidden' }}>
          {rows.map((r, i) => (
            <div key={r.rank} style={{
              padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 11,
              background: r.me ? '#FFF8EC' : '#fff',
              borderBottom: i === rows.length - 1 ? 'none' : `1px solid ${C.line}`,
              borderLeft: r.me ? `3px solid ${C.orange}` : '3px solid transparent',
            }}>
              <div style={{ width: 24, textAlign: 'center', fontSize: medal[r.rank] ? 18 : 13, fontWeight: 800, color: r.rank <= 3 ? C.orangeDeep : C.muted }}>
                {medal[r.rank] || r.rank}
              </div>
              <div style={{
                width: 34, height: 34, borderRadius: 17, flexShrink: 0,
                background: r.me ? C.orange : C.green, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 800,
              }}>{r.name[0]}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: r.me ? 800 : 700, color: C.text, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {r.name}
                  <span style={{ fontSize: 9.5, color: C.green, background: '#E5F0EA', borderRadius: 999, padding: '1px 7px', fontWeight: 700 }}>{r.pref}</span>
                  {r.me && <span style={{ fontSize: 10, color: C.orangeDeep, fontWeight: 700 }}>YOU</span>}
                </div>
                <div style={{ fontSize: 9.5, color: C.muted, marginTop: 2 }}>志望: {r.tag}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: C.orangeDeep }}>{r.pt}</div>
                <div style={{ fontSize: 9, color: C.muted }}>pt</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', fontSize: 11, color: C.muted, marginTop: 12, lineHeight: 1.6 }}>
          あと <b style={{ color: C.orangeDeep }}>60pt</b> で 3位！<br/>今日のうちに問題を解いて順位を上げよう
        </div>
      </div>
      <TabBar active="league" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 14: Quiz result / celebration
// ─────────────────────────────────────────────────────────────
function S14_QuizResult() {
  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', fontFamily: FONT, overflow: 'hidden',
      background: 'linear-gradient(165deg, #00C277 0%, #00713C 50%, #013A1E 100%)',
    }}>
      <StatusDots dark />
      {/* confetti */}
      {[['12%',60,'#FEAD3C',8],['78%',90,'#fff',6],['30%',140,'#FEAD3C',5],['66%',150,'#9FE2BF',7],['20%',200,'#fff',5],['85%',210,'#FEAD3C',6],['46%',80,'#9FE2BF',6]].map((c,i)=>(
        <div key={i} style={{ position:'absolute', left:c[0], top:c[1], width:c[3], height:c[3], borderRadius:2, background:c[2], opacity:0.85, transform:`rotate(${i*40}deg)` }}/>
      ))}

      <div style={{ padding: '24px 24px 0', textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <div style={{ fontSize: 64 }}>🎉</div>
        <div style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginTop: 4, letterSpacing: 1 }}>クリア！</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 6 }}>数的処理 ・ 速さの基礎</div>

        {/* score */}
        <div style={{
          marginTop: 22, display: 'inline-flex', alignItems: 'baseline', gap: 4,
          background: 'rgba(255,255,255,0.1)', borderRadius: 16, padding: '14px 28px',
        }}>
          <span style={{ fontSize: 46, fontWeight: 900, color: HILITE, lineHeight: 1, textShadow: HILITE_SHADOW }}>13</span>
          <span style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>/ 15 問正解</span>
        </div>
      </div>

      {/* reward cards */}
      <div style={{ padding: '24px 20px 0', display: 'flex', flexDirection: 'column', gap: 10, position: 'relative', zIndex: 2 }}>
        {/* points earned */}
        <div style={{ background: '#fff', borderRadius: 14, padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 18 }}>⭐️</span>
            <div>
              <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>獲得ポイント</div>
              <div style={{ fontSize: 10.5, color: C.muted, marginTop: 2 }}>今日の合計 240pt</div>
            </div>
          </div>
          <span style={{ fontSize: 24, fontWeight: 900, color: C.orangeDeep }}>+130<span style={{ fontSize: 13, color: C.text, fontWeight: 800 }}>pt</span></span>
        </div>

        {/* streak */}
        <div style={{ background: '#fff', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <Flame size={30} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>連続学習 記録更新！</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>今日も達成 ・ 明日も続けよう</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{ fontSize: 13, color: C.muted, fontWeight: 700 }}>12→</span>
            <span style={{ fontSize: 24, fontWeight: 900, color: C.orangeDeep }}>13</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.muted }}>日</span>
          </div>
        </div>

        {/* today's ranking */}
        <div style={{ background: '#fff', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 26 }}>🏆</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: C.text }}>今日のランキング</div>
            <div style={{ fontSize: 11, color: C.muted, marginTop: 2 }}>順位が上がりました</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: C.green, fontWeight: 800, fontSize: 14 }}>
            <span style={{ color: C.muted }}>6位</span>
            <span>→ 4位</span>
            <span style={{ fontSize: 15 }}>↑</span>
          </div>
        </div>

        {/* promo slot — 達成感のピークでアップセル */}
        <PromoSlotCompact title="この調子で合格を確実に" sub="プロ講師の個別指導 ・ 無料体験 受付中" />
      </div>

      {/* CTAs */}
      <div style={{ position: 'absolute', bottom: 30, left: 24, right: 24, display: 'flex', flexDirection: 'column', gap: 10, zIndex: 3 }}>
        <div style={{
          background: GRAD_ORANGE, color: '#fff', borderRadius: 14, padding: '16px 0',
          textAlign: 'center', fontWeight: 800, fontSize: 15, boxShadow: GLOW_ORANGE,
        }}>もう1セット解く（+ボーナスpt）</div>
        <div style={{
          background: 'rgba(255,255,255,0.14)', color: '#fff', borderRadius: 12, padding: '13px 0',
          textAlign: 'center', fontWeight: 700, fontSize: 14,
        }}>ホームに戻る</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Screen 15: Streak detail (loss-aversion core)
// ─────────────────────────────────────────────────────────────
function S15_Streak() {
  const milestones = [
    { d: 7, label: 'ブロンズ', done: true },
    { d: 14, label: 'シルバー', done: false, next: true },
    { d: 30, label: 'ゴールド', done: false },
    { d: 100, label: 'レジェンド', done: false },
  ];
  // 5 weeks x 7 days
  const cells = Array.from({ length: 35 }, (_, i) => {
    const studied = i >= 9 && i <= 32 && i !== 18 && i !== 25;
    const today = i === 32;
    return { studied, today };
  });
  return (
    <div style={{ width: '100%', height: '100%', background: C.bg, position: 'relative', fontFamily: FONT, overflow: 'hidden' }}>
      <StatusDots dark />
      {/* hero */}
      <div style={{ background: GRAD_GREEN, color: '#fff', padding: '8px 20px 26px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ height: 44, display: 'flex', alignItems: 'center' }}>
          <svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <div style={{ flex: 1, textAlign: 'center', fontSize: 15, fontWeight: 700, marginRight: 22 }}>連続学習</div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 6 }}>
          <div style={{ fontSize: 80, lineHeight: 1 }}>🔥</div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, marginTop: 4 }}>
            <span style={{ fontSize: 64, fontWeight: 900, color: HILITE, letterSpacing: -2, lineHeight: 1, textShadow: HILITE_SHADOW }}>12</span>
            <span style={{ fontSize: 20, fontWeight: 800 }}>日連続</span>
          </div>
          <div style={{
            marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.15)', borderRadius: 999, padding: '6px 14px', fontSize: 11.5, fontWeight: 700,
          }}>🏆 自己ベスト記録を更新中</div>
        </div>
      </div>

      {/* danger band */}
      <div style={{
        margin: '-14px 16px 0', background: '#FFF1DD', border: `1.5px solid ${C.orange}`,
        borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: '0 6px 16px rgba(255,122,26,0.18)', position: 'relative', zIndex: 2,
      }}>
        <span style={{ fontSize: 22 }}>⏰</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: C.orangeDeep }}>今日はまだ学習していません</div>
          <div style={{ fontSize: 10.5, color: '#9A6320', marginTop: 2 }}>あと <b>3時間</b> で連続記録が途切れます</div>
        </div>
        <div style={{ background: GRAD_ORANGE, color: '#fff', borderRadius: 999, padding: '8px 14px', fontSize: 11.5, fontWeight: 800, boxShadow: GLOW_ORANGE }}>守る</div>
      </div>

      {/* milestones */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 12 }}>マイルストーン</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 22, left: 22, right: 22, height: 3, background: C.line }} />
          <div style={{ position: 'absolute', top: 22, left: 22, width: '30%', height: 3, background: GRAD_ORANGE }} />
          {milestones.map((m) => (
            <div key={m.d} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 1 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 22,
                background: m.done ? GRAD_ORANGE : m.next ? '#fff' : '#F2F0E8',
                border: m.next ? `2px dashed ${C.orange}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: m.done ? 20 : 13, fontWeight: 800, color: m.done ? '#fff' : C.muted,
                boxShadow: m.done ? GLOW_ORANGE : 'none',
              }}>{m.done ? '🔥' : m.d}</div>
              <div style={{ fontSize: 9.5, fontWeight: 700, color: m.next ? C.orangeDeep : C.muted, marginTop: 6 }}>{m.d}日</div>
              <div style={{ fontSize: 8.5, color: C.muted }}>{m.label}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', fontSize: 11, color: C.muted, marginTop: 14 }}>
          あと <b style={{ color: C.orangeDeep }}>2日</b> で「シルバー」記録に到達！
        </div>
      </div>

      {/* calendar */}
      <div style={{ padding: '22px 16px 0' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: C.text, marginBottom: 10 }}>この1ヶ月</div>
        <div style={{ background: '#fff', borderRadius: 14, border: `1px solid ${C.line}`, padding: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 7 }}>
            {cells.map((c, i) => (
              <div key={i} style={{
                aspectRatio: '1', borderRadius: 8,
                background: c.studied ? '#FFF1DD' : '#F2F0E8',
                border: c.today ? `1.5px solid ${C.orange}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{c.studied && <Flame size={14} />}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ height: 30 }} />
    </div>
  );
}


Object.assign(window, {
  S01_Splash, S02_Onboarding, S03_GoalSelect, S04_Home,
  S05_Quiz, S06_Video, S07_News, S08_QuizSolve, S09_Video,
  S10_Schedule, S11_ExamDetail, S12_Settings,
  S13_League, S14_QuizResult, S15_Streak,
  DailyRankBanner,
  LineConsultBanner,
  WF_C: C, WF_FONT: FONT,
});
