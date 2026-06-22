// canvas.jsx — Layout, arrows, pan/zoom

const SCREEN_W = 402;
const SCREEN_H = 874;
const FRAME_PAD_X = 22; // iPhone bezel padding
const FRAME_PAD_Y = 22;
const FRAME_W = SCREEN_W + FRAME_PAD_X * 2;
const FRAME_H = SCREEN_H + FRAME_PAD_Y * 2;
const LABEL_H = 90;
const SPACING_X = 140; // horizontal gap between screens
const SPACING_Y = 200; // vertical gap

// ─────────────────────────────────────────────────────────────
// iPhone frame wrapper
// ─────────────────────────────────────────────────────────────
function Phone({ children, dark = false }) {
  return (
    <div style={{
      width: FRAME_W, height: FRAME_H,
      borderRadius: 56,
      background: '#1A1A1A',
      padding: FRAME_PAD_Y + 'px ' + FRAME_PAD_X + 'px',
      boxSizing: 'border-box',
      boxShadow: '0 30px 60px rgba(0,0,0,0.18), 0 8px 20px rgba(0,0,0,0.1), 0 0 0 1.5px rgba(255,255,255,0.1) inset',
      position: 'relative',
    }}>
      <div style={{
        width: SCREEN_W, height: SCREEN_H,
        borderRadius: 38,
        overflow: 'hidden',
        position: 'relative',
        background: dark ? '#000' : '#FAFAF7',
      }}>
        {/* dynamic island */}
        <div style={{
          position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
          width: 110, height: 32, borderRadius: 20, background: '#000', zIndex: 100,
        }}/>
        {children}
        {/* home indicator */}
        <div style={{
          position: 'absolute', bottom: 7, left: '50%', transform: 'translateX(-50%)',
          width: 130, height: 4.5, borderRadius: 100,
          background: dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.3)',
          zIndex: 200,
        }}/>
      </div>
    </div>
  );
}

function ScreenLabel({ num, title, desc }) {
  return (
    <div className="screen-label">
      <div className="screen-num">画面 {num}</div>
      <div className="screen-title">{title}</div>
      {desc && <div className="screen-desc">{desc}</div>}
    </div>
  );
}

// A single screen card with label
function ScreenCard({ id, x, y, num, title, desc, children, dark = false }) {
  return (
    <div className="screen-card" id={id} style={{
      left: x, top: y, width: FRAME_W,
    }}>
      <ScreenLabel num={num} title={title} desc={desc} />
      <Phone dark={dark}>{children}</Phone>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Layout — based on user flow patterns from spec
// ─────────────────────────────────────────────────────────────
//
// Row 1 (initial flow):  [01 Splash] → [02 Onboarding] → [03 Goal Select]
// Row 2 (home variants): [04A registered+history] [04B registered no-history] [04C unregistered]
// Row 3 (4 tabs):        [05 Quiz] [06 Video] [07 News]
// Row 4 (deep screens):  [08 Quiz Solve] [09 Video Player] [10 Schedule] [11 Exam Detail] [12 Settings]
// ─────────────────────────────────────────────────────────────

const COL_W = FRAME_W + SPACING_X;
const ROW_H = FRAME_H + LABEL_H + SPACING_Y;

const POS = {
  // Row 1 — initial flow
  s01: { col: 0, row: 0 },
  s02: { col: 1, row: 0 },
  s03: { col: 2, row: 0 },

  // Row 2 — home variants
  s04A: { col: 0.4, row: 1 },
  s04B: { col: 1.6, row: 1 },
  s04C: { col: 2.8, row: 1 },

  // Row 3 — other tabs
  s05:  { col: 0, row: 2 },
  s06:  { col: 1.1, row: 2 },
  s07:  { col: 2.2, row: 2 },
  s12:  { col: 3.3, row: 2 },

  // Row 4 — deep screens
  s08:  { col: 0, row: 3 },
  s09:  { col: 1.1, row: 3 },
  s10:  { col: 2.2, row: 3 },
  s11:  { col: 3.3, row: 3 },

  // Row 5 — streak + today's ranking
  s14:  { col: 0, row: 4 },
  s13:  { col: 1.1, row: 4 },
  s15:  { col: 2.2, row: 4 },
};

// Section group rectangles (visual grouping)
const SECTIONS = [
  { id: 'init', title: '① 初回起動フロー', cols: [0, 2], rows: [0, 0], color: '#00713C' },
  { id: 'home', title: '② ホームタブ — 状態別 3案', cols: [0.4, 2.8], rows: [1, 1], color: '#FF7A1A' },
  { id: 'tabs', title: '③ メインタブ + 設定', cols: [0, 3.3], rows: [2, 2], color: '#00713C' },
  { id: 'deep', title: '④ 機能画面(タブから遷移)', cols: [0, 3.3], rows: [3, 3], color: '#5F5E5A' },
  { id: 'game', title: '⑤ 連続ストリーク + 今日のポイントランキング', cols: [0, 2.2], rows: [4, 4], color: '#FF7A1A' },
];

// Arrow connections (from screen id, to screen id, with optional label/style)
// Style: 'main' (green), 'cond' (orange dashed), 'ext' (gray dashed)
const ARROWS = [
  // Row 1 flow
  { from: 's01', to: 's02', label: '初回起動 1.5秒後', style: 'main', side: 'right' },
  { from: 's02', to: 's03', label: '志望先を選んで始める', style: 'main', side: 'right' },

  // Row 1 → Row 2 (multiple branches)
  { from: 's01', to: 's04A', label: '2回目以降', style: 'cond', side: 'bottom-curve-right' },
  { from: 's03', to: 's04A', label: '決定', style: 'main', side: 'bottom' },
  { from: 's02', to: 's04C', label: 'とりあえず始める', style: 'cond', side: 'bottom-curve' },
  { from: 's03', to: 's04C', label: 'スキップ', style: 'cond', side: 'bottom-right' },

  // Row 2 home → 03 (re-select)
  { from: 's04C', to: 's03', label: '志望先を探す', style: 'main', side: 'top-curve' },

  // Row 2 → Row 3 (tab nav)
  { from: 's04A', to: 's05', label: '問題タブ', style: 'main', side: 'bottom' },
  { from: 's04A', to: 's06', label: '動画タブ', style: 'main', side: 'bottom-right' },
  { from: 's04A', to: 's07', label: 'お知らせタブ', style: 'main', side: 'bottom-right' },
  { from: 's04A', to: 's12', label: '⚙ 設定', style: 'cond', side: 'bottom-right' },

  // Row 3 → Row 4
  { from: 's05', to: 's08', label: '問題集タップ', style: 'main', side: 'bottom' },
  { from: 's06', to: 's09', label: '動画タップ', style: 'main', side: 'bottom' },
  { from: 's04A', to: 's10', label: '他の試験を見る', style: 'main', side: 'bottom-right' },
  { from: 's10', to: 's11', label: '項目タップ', style: 'main', side: 'right' },
  { from: 's04A', to: 's11', label: 'カウントダウン/直近試験', style: 'cond', side: 'bottom-right' },

  // Settings → Goal select
  { from: 's12', to: 's03', label: '志望先の変更', style: 'cond', side: 'top-curve' },

  // Row 4 → Row 5 (streak + today's ranking)
  { from: 's08', to: 's14', label: 'セット完了', style: 'main', side: 'bottom' },
  { from: 's14', to: 's13', label: '今日の順位更新', style: 'cond', side: 'right' },
  { from: 's04A', to: 's13', label: '順位タブ', style: 'main', side: 'bottom-right' },
  { from: 's04A', to: 's15', label: '🔥ストリーク', style: 'cond', side: 'bottom-right' },
];

// ─────────────────────────────────────────────────────────────
// Compute arrow paths
// ─────────────────────────────────────────────────────────────
function getScreenBox(id) {
  const p = POS[id];
  if (!p) return null;
  const x = p.col * COL_W;
  const y = p.row * ROW_H;
  return {
    x, y,
    fx: x, fy: y + LABEL_H, // frame top-left
    cx: x + FRAME_W / 2,
    top: y + LABEL_H,
    bottom: y + LABEL_H + FRAME_H,
    left: x,
    right: x + FRAME_W,
  };
}

function buildArrowPath(arrow) {
  const a = getScreenBox(arrow.from);
  const b = getScreenBox(arrow.to);
  if (!a || !b) return null;

  let x1, y1, x2, y2, c1x, c1y, c2x, c2y;

  if (arrow.side === 'right') {
    x1 = a.right; y1 = a.top + FRAME_H / 2;
    x2 = b.left; y2 = b.top + FRAME_H / 2;
    c1x = x1 + 60; c1y = y1;
    c2x = x2 - 60; c2y = y2;
  } else if (arrow.side === 'bottom') {
    x1 = a.cx; y1 = a.bottom;
    x2 = b.cx; y2 = b.top;
    c1x = x1; c1y = y1 + 80;
    c2x = x2; c2y = y2 - 80;
  } else if (arrow.side === 'bottom-right') {
    x1 = a.cx + 50; y1 = a.bottom;
    x2 = b.cx; y2 = b.top;
    c1x = x1; c1y = y1 + 100;
    c2x = x2; c2y = y2 - 80;
  } else if (arrow.side === 'bottom-curve') {
    x1 = a.cx - 60; y1 = a.bottom;
    x2 = b.cx; y2 = b.top;
    c1x = x1; c1y = y1 + 120;
    c2x = x2; c2y = y2 - 80;
  } else if (arrow.side === 'bottom-curve-right') {
    x1 = a.cx + 80; y1 = a.bottom;
    x2 = b.cx - 60; y2 = b.top;
    c1x = x1 + 100; c1y = y1 + 100;
    c2x = x2; c2y = y2 - 80;
  } else if (arrow.side === 'top-curve') {
    // upward curve to s03 (return path)
    x1 = a.cx; y1 = a.top;
    x2 = b.cx; y2 = b.bottom;
    // route around to the right
    const dx = Math.abs(x2 - x1);
    c1x = x1; c1y = y1 - 200;
    c2x = x2; c2y = y2 + 200;
  } else {
    // default
    x1 = a.cx; y1 = a.bottom;
    x2 = b.cx; y2 = b.top;
    c1x = x1; c1y = y1 + 80;
    c2x = x2; c2y = y2 - 80;
  }

  const path = `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`;
  // label position — midpoint of curve
  const mt = 0.5;
  const lx = (1-mt)**3 * x1 + 3*(1-mt)**2*mt * c1x + 3*(1-mt)*mt**2 * c2x + mt**3 * x2;
  const ly = (1-mt)**3 * y1 + 3*(1-mt)**2*mt * c1y + 3*(1-mt)*mt**2 * c2y + mt**3 * y2;

  return { path, x1, y1, x2, y2, lx, ly };
}

// ─────────────────────────────────────────────────────────────
// Annotations — positioned relative to screens
// ─────────────────────────────────────────────────────────────
const ANNOTATIONS = [
  // s01
  { x: -440, y: 0, kind: 'cond', text: '【条件分岐】初回起動 → ②オンボーディング、2回目以降 → ④ホーム' },
  // s02
  { afterScreen: 's02', dx: 0, dy: -200, w: FRAME_W, kind: 'cond', text: '【最終スライド】メイン:「志望先を選んで始める」/ サブ:「とりあえず始める」' },
  // s03
  { afterScreen: 's03', dx: FRAME_W + 30, dy: 100, w: 220, kind: '', text: '検索 + カテゴリタブ(国家・地方・市役所・警察・消防)/ 単一選択・あとから変更可' },
  // home variants
  { afterScreen: 's04A', dx: 0, dy: -150, w: FRAME_W, kind: '', text: '【志望先 登録済み + 学習履歴あり】カウントダウン + 「続きから」表示。1人の利用者の通常状態' },
  { afterScreen: 's04B', dx: 0, dy: -150, w: FRAME_W, kind: 'cond', text: '【登録済み + 履歴なし】カウントダウンあり、「続きから」非表示。初回志望先設定後' },
  { afterScreen: 's04C', dx: 0, dy: -150, w: FRAME_W, kind: 'cond', text: '【未登録 + 履歴なし】ヒーローはCTA「志望先を探す」。スキップ選択時' },
  // s08 — quiz solve
  { afterScreen: 's08', dx: FRAME_W + 30, dy: 60, w: 220, kind: '', text: '回答後の状態。✕誤答 → 解説 + 解説動画ボタン → 動画再生に遷移可能' },
  // s09 video
  { afterScreen: 's09', dx: FRAME_W + 30, dy: 60, w: 220, kind: '', text: '関連動画の横スクロールカードから次の動画へ' },
  // s11
  { afterScreen: 's11', dx: FRAME_W + 30, dy: 60, w: 220, kind: '', text: 'ブックマークで第二・第三志望として保存。公式サイトは外部ブラウザ起動' },
  // s06 - external LINE
  { afterScreen: 's04A', dx: 0, dy: FRAME_H + LABEL_H + 30, w: 320, kind: 'cond', text: '【外部リンク】「講師に相談」セクション → 公式LINE登録ページ(外部ブラウザ or LINEアプリ起動)' },
];

// ─────────────────────────────────────────────────────────────
// Section group rendering
// ─────────────────────────────────────────────────────────────
function SectionGroup({ section }) {
  const x1 = section.cols[0] * COL_W - 30;
  const x2 = section.cols[1] * COL_W + FRAME_W + 30;
  const y1 = section.rows[0] * ROW_H - 40;
  const y2 = section.rows[1] * ROW_H + FRAME_H + LABEL_H + 30;
  return (
    <div style={{
      position: 'absolute',
      left: x1, top: y1, width: x2 - x1, height: y2 - y1,
      border: `2px dashed ${section.color}33`,
      borderRadius: 28,
      background: section.color === '#00713C' ? 'rgba(0,88,45,0.025)' : section.color === '#FF7A1A' ? 'rgba(254,173,60,0.04)' : 'rgba(95,94,90,0.025)',
      pointerEvents: 'none',
    }}>
      <div style={{
        position: 'absolute', top: -14, left: 32,
        background: '#F5F2E9',
        padding: '4px 14px',
        fontSize: 13, fontWeight: 800,
        color: section.color,
        letterSpacing: 1,
        borderRadius: 6,
      }}>{section.title}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Arrows layer
// ─────────────────────────────────────────────────────────────
function ArrowsLayer({ width, height }) {
  const styleColors = {
    main: { stroke: '#00713C', dash: 'none', op: 0.85 },
    cond: { stroke: '#FF7A1A', dash: '8 6', op: 0.95 },
    ext:  { stroke: '#5F5E5A', dash: '4 5', op: 0.7 },
  };
  return (
    <svg className="arrow-svg" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        {Object.entries(styleColors).map(([k, s]) => (
          <marker key={k} id={`arrow-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={s.stroke}/>
          </marker>
        ))}
      </defs>
      {ARROWS.map((arr, i) => {
        const p = buildArrowPath(arr);
        if (!p) return null;
        const s = styleColors[arr.style];
        return (
          <g key={i}>
            <path d={p.path} fill="none" stroke={s.stroke}
              strokeWidth="2" strokeDasharray={s.dash} opacity={s.op}
              markerEnd={`url(#arrow-${arr.style})`}/>
            {arr.label && (
              <g>
                <rect x={p.lx - arr.label.length * 4 - 8} y={p.ly - 11}
                  width={arr.label.length * 8 + 16} height={22} rx="4"
                  fill="#FAFAF7" stroke={s.stroke} strokeWidth="1" opacity="0.95"/>
                <text x={p.lx} y={p.ly + 4}
                  fontSize="11" fontWeight="600" fill={s.stroke}
                  textAnchor="middle"
                  fontFamily="Noto Sans JP, sans-serif">
                  {arr.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────
// Main canvas
// ─────────────────────────────────────────────────────────────
function FlowCanvas() {
  // Total canvas size based on layout
  const maxCol = 4.3;
  const maxRow = 5;
  const W = maxCol * COL_W + 600;
  const H = maxRow * ROW_H + 400;

  return (
    <div style={{ position: 'relative', width: W, height: H }}>
      {/* Section backgrounds (behind everything) */}
      {SECTIONS.map(s => <SectionGroup key={s.id} section={s} />)}

      {/* Arrows layer */}
      <ArrowsLayer width={W} height={H} />

      {/* Annotations */}
      {ANNOTATIONS.map((a, i) => {
        let x = a.x, y = a.y;
        if (a.afterScreen) {
          const b = getScreenBox(a.afterScreen);
          x = b.x + (a.dx || 0);
          y = b.y + (a.dy || 0);
        }
        return (
          <div key={i} className={`annot ${a.kind}`} style={{
            left: x, top: y, width: a.w || 200, maxWidth: 'none',
          }}>
            {a.text}
          </div>
        );
      })}

      {/* Screens */}
      <ScreenCard id="s01" {...layoutFor('s01')}
        num="01" title="スプラッシュ" desc="ブランド導入・1.5秒で自動遷移"
        dark>
        <S01_Splash />
      </ScreenCard>

      <ScreenCard id="s02" {...layoutFor('s02')}
        num="02" title="オンボーディング" desc="3〜4枚スワイプ・最終スライドにCTA">
        <S02_Onboarding />
      </ScreenCard>

      <ScreenCard id="s03" {...layoutFor('s03')}
        num="03" title="志望先選択" desc="第一志望を登録 → ホームのカウントダウンへ">
        <S03_GoalSelect />
      </ScreenCard>

      {/* Home variants — annotated as 04A/04B/04C */}
      <ScreenCard id="s04A" {...layoutFor('s04A')}
        num="04 A" title="ホーム(通常状態)" desc="登録済み + 学習履歴あり ← 通常の利用状態">
        <S04_Home registered={true} hasHistory={true} />
      </ScreenCard>

      <ScreenCard id="s04B" {...layoutFor('s04B')}
        num="04 B" title="ホーム(登録済み・履歴なし)" desc="志望先設定直後 ・「続きから」非表示">
        <S04_Home registered={true} hasHistory={false} />
      </ScreenCard>

      <ScreenCard id="s04C" {...layoutFor('s04C')}
        num="04 C" title="ホーム(志望先 未登録)" desc="ヒーローはCTA「志望先を探す」">
        <S04_Home registered={false} hasHistory={false} />
      </ScreenCard>

      <ScreenCard id="s05" {...layoutFor('s05')}
        num="05" title="問題タブ" desc="基礎/ランダム/小テスト/過去問の4方式">
        <S05_Quiz />
      </ScreenCard>

      <ScreenCard id="s06" {...layoutFor('s06')}
        num="06" title="動画タブ" desc="ロードマップ・科目別・YouTubeライブ予定">
        <S06_Video />
      </ScreenCard>

      <ScreenCard id="s07" {...layoutFor('s07')}
        num="07" title="お知らせタブ" desc="プッシュ通知履歴を遡って確認">
        <S07_News />
      </ScreenCard>

      <ScreenCard id="s12" {...layoutFor('s12')}
        num="12" title="設定" desc="ホーム右上 ⚙ から ・志望先変更・通知・LINE">
        <S12_Settings />
      </ScreenCard>

      <ScreenCard id="s08" {...layoutFor('s08')}
        num="08" title="問題演習" desc="回答前/回答後の2状態 ・解説動画ボタン付き">
        <S08_QuizSolve />
      </ScreenCard>

      <ScreenCard id="s09" {...layoutFor('s09')}
        num="09" title="動画再生" desc="プレイヤー + メタ + 関連動画" dark>
        <S09_Video />
      </ScreenCard>

      <ScreenCard id="s10" {...layoutFor('s10')}
        num="10" title="試験スケジュール一覧" desc="検索・フィルター・ブックマーク">
        <S10_Schedule />
      </ScreenCard>

      <ScreenCard id="s11" {...layoutFor('s11')}
        num="11" title="試験詳細" desc="主要日程テーブル + 試験情報 + 公式リンク">
        <S11_ExamDetail />
      </ScreenCard>

      <ScreenCard id="s14" {...layoutFor('s14')}
        num="14" title="クリア演出(報酬)" desc="獲得ポイント・ストリーク更新・今日の順位上昇を見せる" dark>
        <S14_QuizResult />
      </ScreenCard>

      <ScreenCard id="s13" {...layoutFor('s13')}
        num="13" title="今日のポイントランキング" desc="今日の獲得ポイントで競争 ・ 毎日0時リセット">
        <S13_League />
      </ScreenCard>

      <ScreenCard id="s15" {...layoutFor('s15')}
        num="15" title="連続ストリーク詳細" desc="巨大な炎 ・ マイルストーン ・ 途切れ警告 ・ 30日カレンダー">
        <S15_Streak />
      </ScreenCard>
    </div>
  );
}

function layoutFor(id) {
  const p = POS[id];
  return { x: p.col * COL_W, y: p.row * ROW_H };
}

// ─────────────────────────────────────────────────────────────
// Pan/zoom controller (vanilla)
// ─────────────────────────────────────────────────────────────
function setupPanZoom() {
  const canvas = document.getElementById('canvas');
  const inner = document.getElementById('canvasInner');
  const zoomLevel = document.getElementById('zoomLevel');
  let scale = 0.5;
  let tx = 50, ty = 80;
  let dragging = false; let lastX = 0; let lastY = 0;

  const apply = () => {
    inner.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
    zoomLevel.textContent = Math.round(scale * 100) + '%';
  };

  const fit = () => {
    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    // Inner natural size — read from rendered children later
    const innerW = inner.firstChild ? inner.firstChild.offsetWidth : 4000;
    const innerH = inner.firstChild ? inner.firstChild.offsetHeight : 3500;
    const sx = (cw - 80) / innerW;
    const sy = (ch - 160) / innerH;
    scale = Math.min(sx, sy, 1);
    tx = (cw - innerW * scale) / 2;
    ty = (ch - innerH * scale) / 2 + 20;
    apply();
  };

  canvas.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true; lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    tx += e.clientX - lastX;
    ty += e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    apply();
  });
  window.addEventListener('mouseup', () => { dragging = false; });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const factor = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.15, Math.min(2, scale * factor));
    // zoom toward cursor
    tx = mx - (mx - tx) * (newScale / scale);
    ty = my - (my - ty) * (newScale / scale);
    scale = newScale;
    apply();
  }, { passive: false });

  document.getElementById('zoomIn').addEventListener('click', () => {
    scale = Math.min(2, scale * 1.2); apply();
  });
  document.getElementById('zoomOut').addEventListener('click', () => {
    scale = Math.max(0.15, scale / 1.2); apply();
  });
  document.getElementById('zoomFit').addEventListener('click', fit);

  // initial fit after react renders
  setTimeout(fit, 100);
  apply();
}

// ─────────────────────────────────────────────────────────────
// Boot
// ─────────────────────────────────────────────────────────────
const root = ReactDOM.createRoot(document.getElementById('canvasInner'));
root.render(<FlowCanvas />);

// Pan/zoom
setTimeout(setupPanZoom, 50);
