// ZAP title shot — video-shotcraft card `blur-slide` (demos/typography/blur-slide/BlurSlide.tsx)
// Motion grammar kept verbatim from the card: each word's opacity / translateY / blur share ONE
// progress p on ONE ease (EASE.out); headline words 4f apart, 22f windows, hero word last with a
// 30f window and tracking tightened on the same p; subtitle starts before the headline finishes
// (overlap reads as one sentence); slow 1→1.03 push through the hold.
//
// Reskinned to ZAP's existing brand (video-edit/index.html): near-black #07070b stage,
// #f4f4f5 ink, #a1a1aa secondary, #facc15 electric-yellow accent, Inter only. With a single type
// family, headline/subtitle hierarchy comes from size + weight (800 vs 400) instead of serif/sans.
//
// Timing (30fps, 120f)
//   0–24   masthead + hairline draw in (first frame is not empty)
//   4–22   eyebrow blur-slides in
//   10–36  "Fast." "Sharp." (4f stagger, 22f each)
//   30–60  "Electric." hero word — yellow, longest window, lands last
//   34–74  subtitle (2.4f stagger, 20f each, smaller dy/blur)
//   72–98  footer hairline + tag
//   80–119 hold with slow push
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Look, Stage, alpha } from './Look';
import { EASE, ramp } from './Polish';

export const ZAP_BLUR_SLIDE_DURATION = 120;

const ZAP: Look = {
  name: 'graphite', dark: true,
  bg: ['#0d0d12', '#09090e', '#07070b'], light: '#facc15',
  surface: '#111116', surface2: '#18181f', line: 'rgba(244,244,245,0.12)',
  ink: '#f4f4f5', ink2: '#a1a1aa', ink3: '#71717a',
  accent: '#facc15', accent2: '#f59e0b', onAccent: '#07070b', shadow: '#000000',
};

const INTER = 'Inter, "Inter Display", ui-sans-serif, system-ui, sans-serif';
const LEFT = 168;

type Word = { text: string; start: number; dur: number; style?: React.CSSProperties; track?: [number, number] };

const Words: React.FC<{ words: Word[]; dy: number; blur: number; gap: string; style: React.CSSProperties }> = ({ words, dy, blur, gap, style }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap, whiteSpace: 'nowrap', ...style }}>
      {words.map((w, i) => {
        const p = ramp(frame, w.start, w.dur, EASE.out);
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: p,
              transform: `translateY(${((1 - p) * dy).toFixed(2)}px)`,
              filter: p >= 0.999 ? undefined : `blur(${((1 - p) * blur).toFixed(2)}px)`,
              letterSpacing: w.track ? `${(w.track[0] + (w.track[1] - w.track[0]) * p).toFixed(4)}em` : undefined,
              ...w.style,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};

const H1_A: Word[] = ['Fast.', 'Sharp.'].map((text, i) => ({ text, start: 10 + i * 4, dur: 22 }));
const H1_B: Word[] = [
  { text: 'Electric.', start: 30, dur: 30, track: [0.03, -0.045], style: { color: ZAP.accent, textShadow: `0 0 60px ${alpha(ZAP.accent, 0.25)}` } },
];
const H2: Word[] = 'Meet ZAP — built to move at your speed.'.split(' ').map((text, i) => ({ text, start: 34 + i * 2.4, dur: 20 }));

export const ZapBlurSlide: React.FC = () => {
  const frame = useCurrentFrame();
  const push = 1 + 0.03 * ramp(frame, 0, 119, EASE.smooth);
  const rule = ramp(frame, 0, 24, EASE.snappy);
  const kick = ramp(frame, 4, 18, EASE.out);
  const ghost = ramp(frame, 0, 48, EASE.out);
  const foot = ramp(frame, 72, 26, EASE.snappy);
  const headline: React.CSSProperties = {
    fontFamily: INTER, fontSize: 180, fontWeight: 800, lineHeight: 1, letterSpacing: '-0.045em', color: ZAP.ink,
  };
  const label: React.CSSProperties = { fontFamily: INTER, fontSize: 24, fontWeight: 600, letterSpacing: '0.2em' };
  return (
    <Stage look={ZAP} keyLight={{ x: 0.3, y: 0.18 }} fill={null} intensity={0.35} breathe={0.6} grain={0.06} vignette={0.45}>
      {/* background: giant ghost bolt, 5% yellow, drifts opposite the push for parallax */}
      <div
        style={{
          position: 'absolute', right: 90, top: 70, fontFamily: INTER, fontSize: 900, lineHeight: 1,
          color: alpha(ZAP.accent, 0.05 * ghost), filter: ghost >= 0.999 ? undefined : `blur(${((1 - ghost) * 24).toFixed(2)}px)`,
          transform: `translateX(${(-24 * ramp(frame, 0, 119, EASE.smooth)).toFixed(2)}px)`,
        }}
      >
        ⚡
      </div>

      {/* masthead (fixed furniture, not pushed) */}
      <div style={{ ...label, position: 'absolute', left: LEFT, right: LEFT, top: 92, display: 'flex', justifyContent: 'space-between', color: ZAP.ink2, opacity: 0.4 + 0.6 * rule }}>
        <span style={{ color: ZAP.ink, fontWeight: 800, letterSpacing: '0.04em' }}>ZAP<span style={{ color: ZAP.accent }}>.</span></span>
        <span style={{ color: ZAP.ink3 }}>FAST · SHARP · ELECTRIC</span>
      </div>
      <div style={{ position: 'absolute', left: LEFT, top: 140, width: 1920 - LEFT * 2, height: 1.5, background: alpha(ZAP.ink, 0.18), transform: `scaleX(${rule.toFixed(4)})`, transformOrigin: '0 50%' }} />

      <div style={{ position: 'absolute', left: LEFT, top: 972, width: 1920 - LEFT * 2, height: 1.5, background: alpha(ZAP.ink, 0.14), transform: `scaleX(${foot.toFixed(4)})`, transformOrigin: '100% 50%' }} />
      <div style={{ ...label, position: 'absolute', right: LEFT, top: 994, color: ZAP.ink3, opacity: foot }}>ZAP · 2026</div>

      <div style={{ position: 'absolute', inset: 0, transform: `scale(${push.toFixed(5)})`, transformOrigin: `${LEFT}px 560px` }}>
        <div
          style={{
            position: 'absolute', left: LEFT, top: 318, display: 'flex', alignItems: 'center', gap: 18,
            fontFamily: INTER, fontSize: 30, fontWeight: 700, letterSpacing: '0.16em', color: ZAP.accent,
            opacity: kick, transform: `translateY(${((1 - kick) * 18).toFixed(2)}px)`, filter: kick >= 0.999 ? undefined : `blur(${((1 - kick) * 6).toFixed(2)}px)`,
          }}
        >
          <span style={{ width: 14, height: 14, background: ZAP.accent, display: 'inline-block' }} />
          INTRODUCING ZAP
        </div>

        <Words words={H1_A} dy={64} blur={18} gap="0.22em" style={{ ...headline, position: 'absolute', left: LEFT - 8, top: 384 }} />
        <Words words={H1_B} dy={64} blur={18} gap="0.22em" style={{ ...headline, position: 'absolute', left: LEFT - 8, top: 566 }} />

        <Words
          words={H2}
          dy={26}
          blur={9}
          gap="0.26em"
          style={{ position: 'absolute', left: LEFT, top: 810, fontFamily: INTER, fontSize: 46, fontWeight: 400, letterSpacing: '-0.012em', color: ZAP.ink2, lineHeight: 1.2 }}
        />
      </div>
    </Stage>
  );
};
