/* eslint-disable */
// @ts-nocheck
import React from 'react';
import { useState, useEffect } from 'react';

const fontLink = document.createElement('link');
fontLink.rel = 'stylesheet';
fontLink.href =
  'https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Shippori+Mincho:wght@400;600&display=swap';
document.head.appendChild(fontLink);

// ---- 定数 ----
const colorPresets = [
  { name: 'Pure', fg: '#111111', bg: '#FFFFFF', accent: '#4f46e5' },
  { name: 'Paper', fg: '#1B1B1B', bg: '#FFF6E5', accent: '#b45309' },
  { name: 'Sky', fg: '#0B1F3A', bg: '#EAF4FF', accent: '#2563eb' },
  { name: 'Leaf', fg: '#0F2A1D', bg: '#F1FBF4', accent: '#059669' },
  { name: 'Lavender', fg: '#2A144E', bg: '#F6F1FF', accent: '#7c3aed' },
  { name: 'Midnight', fg: '#F5F5F5', bg: '#0B0B0B', accent: '#a5b4fc' },
  { name: 'Charcoal', fg: '#EDE7DF', bg: '#1A1A1A', accent: '#d97706' },
  { name: 'NightSky', fg: '#EAF2FF', bg: '#0B1220', accent: '#60a5fa' },
  { name: 'DeepForest', fg: '#E9FFF5', bg: '#071A12', accent: '#34d399' },
  { name: 'DarkPlum', fg: '#FFE7D6', bg: '#140B1F', accent: '#c084fc' },
];

const fontPresets = [
  {
    label: 'ゴシック',
    sub: 'OS標準',
    value: '"Zen Kaku Gothic New", sans-serif',
    displayName: 'ゴシック体',
  },
  {
    label: '明朝',
    sub: 'OS標準',
    value: '"Shippori Mincho", serif',
    displayName: '明朝体',
  },
  {
    label: 'ゴシック',
    sub: 'UDフォント',
    value: '"BIZ UDPGothic", sans-serif',
    displayName: 'UDゴシック',
  },
  {
    label: '明朝',
    sub: 'UDフォント',
    value: '"BIZ UDPMincho", serif',
    displayName: 'UD明朝',
  },
  {
    label: '丸ゴシック',
    sub: 'M PLUS Rounded 1c',
    value: '"M PLUS Rounded 1c", sans-serif',
    displayName: '丸ゴシック',
  },
];

const lineHeightOpts = [
  { label: '狭め', value: 1.3 },
  { label: '普通', value: 1.6 },
  { label: '広め', value: 2.0 },
];

// ---- テーマトークン ----
const th = {
  light: {
    bg: '#fafaf9',
    surface: '#ffffff',
    surfaceAlt: '#f5f5f4',
    border: '#e7e5e4',
    borderSubtle: '#d6d3d1',
    text: '#1c1917',
    textMid: '#57534e',
    textLight: '#78716c',
    accent: '#4f46e5',
    accentSoft: '#eef2ff',
    accentText: '#4338ca',
    danger: '#dc2626',
    focusRing: '0 0 0 2px #4f46e5',
  },
  dark: {
    bg: '#0c0a09',
    surface: '#1c1917',
    surfaceAlt: '#292524',
    border: '#44403c',
    borderSubtle: '#57534e',
    text: '#fafaf9',
    textMid: '#a8a29e',
    textLight: '#a8a29e',
    accent: '#818cf8',
    accentSoft: '#1e1b4b',
    accentText: '#a5b4fc',
    danger: '#f87171',
    focusRing: '0 0 0 2px #818cf8',
  },
};

function isLightColor(hex) {
  const c = hex.replace('#', '');
  const r = parseInt(c.substr(0, 2), 16);
  const g = parseInt(c.substr(2, 2), 16);
  const b = parseInt(c.substr(4, 2), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

function useIsMobile(bp = 768) {
  const [m, setM] = useState(
    typeof window !== 'undefined' ? window.innerWidth < bp : true
  );
  useEffect(() => {
    const h = () => setM(window.innerWidth < bp);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, [bp]);
  return m;
}

// ========================================
// 名刺カード
// ========================================
function MeishiCard({ settings, compact = false }) {
  const {
    fontFamily,
    fontSize,
    bold,
    lineHeight,
    fg,
    bg,
    accent,
    nickname,
    fontDisplayName,
  } = settings;
  const w = compact ? 280 : 340;
  const h = compact ? 172 : 214;
  const pad = compact ? 16 : 22;
  const isLight = isLightColor(bg);

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 14,
        background: bg,
        color: fg,
        padding: pad,
        display: 'flex',
        flexDirection: 'column',
        fontFamily,
        fontWeight: bold ? 700 : 400,
        lineHeight,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: `0 1px 3px ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(0,0,0,0.4)'},
                  0 8px 24px ${isLight ? 'rgba(0,0,0,0.07)' : 'rgba(0,0,0,0.5)'},
                  inset 0 1px 0 ${isLight ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.06)'}`,
        border: `1px solid ${isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)'}`,
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* 装飾 */}
      <div
        style={{
          position: 'absolute',
          top: -30,
          right: -30,
          width: compact ? 64 : 80,
          height: compact ? 64 : 80,
          borderRadius: '50%',
          background: accent || fg,
          opacity: 0.07,
        }}
      />

      {/* Header: ロゴ */}
      <div
        style={{
          fontSize: compact ? 8 : 9,
          fontWeight: 500,
          opacity: 0.35,
          fontFamily: '"Zen Kaku Gothic New", sans-serif',
          letterSpacing: '0.08em',
          marginBottom: compact ? 8 : 12,
        }}
      >
        MyYomuMoji Card
      </div>

      {/* Body: メッセージ */}
      <div
        style={{
          flex: 1,
          fontSize: compact
            ? Math.max(fontSize * 0.6, 11)
            : Math.max(fontSize * 0.78, 13),
          lineHeight,
          opacity: 0.9,
        }}
      >
        わたしはこの文字の設定が読みやすいです。書類やメッセージをこの設定にしてもらえると助かります。
      </div>

      {/* Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: compact ? 6 : 10,
        }}
      >
        {/* 左: 設定情報（一般向け表記） */}
        <div
          style={{ fontSize: compact ? 10 : 11, opacity: 0.7, lineHeight: 1.5 }}
        >
          <div>{fontDisplayName}</div>
          <div>
            文字 {fontSize}px
            {bold ? ' / 太字' : ''}
            {lineHeight === 1.3
              ? ' / 行間 狭め'
              : lineHeight === 2.0
                ? ' / 行間 広め'
                : ''}
          </div>
        </div>
        {/* 右: ニックネーム（あれば小さく表示） */}
        {nickname && (
          <div
            style={{
              fontSize: compact ? 10 : 11,
              opacity: 0.6,
              textAlign: 'right',
              maxWidth: '40%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {nickname}
          </div>
        )}
      </div>
    </div>
  );
}

// ========================================
// フォーム部品
// ========================================

function FormRow({ label, description, t, children }) {
  return (
    <div style={{ marginBottom: 24 }}>
      {label && (
        <div
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: t.text,
            marginBottom: description ? 2 : 8,
          }}
        >
          {label}
        </div>
      )}
      {description && (
        <div
          style={{
            fontSize: 12,
            color: t.textMid,
            marginBottom: 8,
            lineHeight: 1.4,
          }}
        >
          {description}
        </div>
      )}
      {children}
    </div>
  );
}

function FontChip({ preset, isSelected, onClick, t }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={isSelected}
      style={{
        padding: '10px 8px',
        borderRadius: 10,
        background: isSelected ? t.accentSoft : t.surface,
        border: isSelected
          ? `2px solid ${t.accent}`
          : `1.5px solid ${t.border}`,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        transition: 'all 0.2s ease',
        outline: 'none',
      }}
      onFocus={(e) => {
        e.target.style.boxShadow = t.focusRing;
      }}
      onBlur={(e) => {
        e.target.style.boxShadow = 'none';
      }}
    >
      <span
        style={{
          fontSize: 22,
          fontFamily: preset.value,
          color: t.text,
          fontWeight: 500,
          lineHeight: 1,
        }}
      >
        あ
      </span>
      <span
        style={{
          fontSize: 10,
          color: isSelected ? t.accentText : t.textMid,
          fontWeight: isSelected ? 600 : 400,
          whiteSpace: 'nowrap',
        }}
      >
        {preset.label}
      </span>
      <span style={{ fontSize: 8, color: t.textLight, whiteSpace: 'nowrap' }}>
        {preset.sub}
      </span>
    </button>
  );
}

function ColorChip({ preset, isSelected, onClick, t }) {
  const isLight = isLightColor(preset.bg);
  return (
    <button
      onClick={onClick}
      aria-pressed={isSelected}
      aria-label={`${preset.name}: 文字色 ${preset.fg}、背景色 ${preset.bg}`}
      title={`${preset.name}\nfg ${preset.fg}\nbg ${preset.bg}`}
      style={{
        width: 48,
        height: 48,
        borderRadius: 10,
        background: preset.bg,
        border: isSelected
          ? `2.5px solid ${t.accent}`
          : `1.5px solid ${isLight ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.15)'}`,
        cursor: 'pointer',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.2s ease, border-color 0.2s ease',
        outline: 'none',
        boxShadow: isSelected
          ? `0 0 0 3px ${t.accentSoft}`
          : '0 1px 3px rgba(0,0,0,0.08)',
        transform: isSelected ? 'scale(1.08)' : 'scale(1)',
        flexShrink: 0,
      }}
      onFocus={(e) => {
        e.target.style.boxShadow = t.focusRing;
      }}
      onBlur={(e) => {
        e.target.style.boxShadow = isSelected
          ? `0 0 0 3px ${t.accentSoft}`
          : '0 1px 3px rgba(0,0,0,0.08)';
      }}
    >
      <span
        style={{
          fontSize: 16,
          fontWeight: 700,
          color: preset.fg,
          fontFamily: '"Zen Kaku Gothic New", sans-serif',
        }}
      >
        Aa
      </span>
      {isSelected && (
        <div
          style={{
            position: 'absolute',
            top: -4,
            right: -4,
            width: 14,
            height: 14,
            borderRadius: '50%',
            background: t.accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ color: '#fff', fontSize: 9, fontWeight: 700 }}>
            &#10003;
          </span>
        </div>
      )}
    </button>
  );
}

function LineHeightChip({ opt, isSelected, onClick, t }) {
  const gaps =
    opt.value === 1.3
      ? [0, 6, 12]
      : opt.value === 1.6
        ? [0, 8, 16]
        : [0, 10, 20];
  return (
    <button
      onClick={onClick}
      aria-pressed={isSelected}
      style={{
        flex: 1,
        padding: '10px 8px',
        borderRadius: 10,
        background: isSelected ? t.accentSoft : t.surface,
        border: isSelected
          ? `2px solid ${t.accent}`
          : `1.5px solid ${t.border}`,
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        outline: 'none',
        transition: 'all 0.2s ease',
      }}
      onFocus={(e) => {
        e.target.style.boxShadow = t.focusRing;
      }}
      onBlur={(e) => {
        e.target.style.boxShadow = 'none';
      }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        {gaps.map((y, i) => (
          <rect
            key={i}
            x="3"
            y={y + 3}
            width="18"
            height="2"
            rx="1"
            fill={isSelected ? t.accent : t.textLight}
          />
        ))}
      </svg>
      <span
        style={{
          fontSize: 11,
          fontWeight: isSelected ? 600 : 400,
          color: isSelected ? t.accentText : t.textMid,
        }}
      >
        {opt.label}
      </span>
    </button>
  );
}

function CustomSlider({ value, onChange, min, max, step, unit, t }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div
        style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8 }}
      >
        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: t.accent,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {value}
          <span style={{ fontSize: 12, fontWeight: 400, color: t.textLight }}>
            {unit}
          </span>
        </span>
      </div>
      <div
        style={{
          position: 'relative',
          height: 28,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: 6,
            borderRadius: 3,
            background: t.surfaceAlt,
            border: `1px solid ${t.border}`,
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              borderRadius: 3,
              background: `linear-gradient(90deg, ${t.accent}80, ${t.accent})`,
            }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="文字サイズ"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          style={{
            position: 'absolute',
            left: 0,
            width: '100%',
            height: 28,
            opacity: 0,
            cursor: 'pointer',
            zIndex: 2,
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: `calc(${pct}% - 10px)`,
            width: 20,
            height: 20,
            borderRadius: '50%',
            background: t.surface,
            border: `2.5px solid ${t.accent}`,
            boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
            pointerEvents: 'none',
            transition: 'left 0.05s ease-out',
          }}
        />
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginTop: 2,
          fontSize: 10,
          color: t.textLight,
        }}
      >
        <span>
          {min}
          {unit}
        </span>
        <span>
          {max}
          {unit}
        </span>
      </div>
    </div>
  );
}

function BoldToggle({ checked, onChange, t }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <span style={{ fontSize: 13, color: t.textMid }}>
        {checked ? 'ON' : 'OFF'}
      </span>
      <button
        role="switch"
        aria-checked={checked}
        aria-label="太字"
        onClick={() => onChange(!checked)}
        style={{
          width: 48,
          height: 28,
          borderRadius: 14,
          padding: 0,
          background: checked ? t.accent : t.borderSubtle,
          border: 'none',
          cursor: 'pointer',
          position: 'relative',
          transition: 'background 0.25s ease',
          outline: 'none',
        }}
        onFocus={(e) => {
          e.target.style.boxShadow = t.focusRing;
        }}
        onBlur={(e) => {
          e.target.style.boxShadow = 'none';
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: checked ? 22 : 2,
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 1px 4px rgba(0,0,0,0.15)',
            transition: 'left 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontSize: 12,
              fontWeight: checked ? 900 : 400,
              color: checked ? t.accent : t.textLight,
              fontFamily: 'serif',
            }}
          >
            B
          </span>
        </span>
      </button>
    </div>
  );
}

function ThemeSwitch({ theme, onChange, t }) {
  const opts = [
    {
      v: 'light',
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ),
    },
    {
      v: 'system',
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      v: 'dark',
      icon: (
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      ),
    },
  ];
  return (
    <div
      style={{
        display: 'flex',
        background: t.surfaceAlt,
        borderRadius: 8,
        padding: 2,
        border: `1px solid ${t.border}`,
      }}
    >
      {opts.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          aria-pressed={theme === o.v}
          title={
            o.v === 'system' ? 'System' : o.v === 'light' ? 'Light' : 'Dark'
          }
          style={{
            width: 32,
            height: 28,
            borderRadius: 6,
            border: 'none',
            cursor: 'pointer',
            background: theme === o.v ? t.surface : 'transparent',
            color: theme === o.v ? t.accent : t.textLight,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: theme === o.v ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            transition: 'all 0.2s ease',
            outline: 'none',
          }}
          onFocus={(e) => {
            e.target.style.boxShadow = t.focusRing;
          }}
          onBlur={(e) => {
            e.target.style.boxShadow =
              theme === o.v ? '0 1px 2px rgba(0,0,0,0.06)' : 'none';
          }}
        >
          {o.icon}
        </button>
      ))}
    </div>
  );
}

function ActionButton({ children, primary, icon, onClick, t, style: s }) {
  const base = primary
    ? {
        background: t.accent,
        color: '#fff',
        border: 'none',
        boxShadow: `0 2px 8px ${t.accent}30`,
      }
    : {
        background: t.surface,
        color: t.text,
        border: `1.5px solid ${t.border}`,
      };
  return (
    <button
      onClick={onClick}
      style={{
        ...base,
        padding: '12px 16px',
        fontSize: 13,
        fontWeight: 600,
        borderRadius: 10,
        cursor: 'pointer',
        outline: 'none',
        fontFamily: '"Zen Kaku Gothic New", sans-serif',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        transition: 'all 0.2s ease',
        minHeight: 44,
        ...s,
      }}
      onFocus={(e) => {
        e.target.style.boxShadow = t.focusRing;
      }}
      onBlur={(e) => {
        e.target.style.boxShadow = primary ? `0 2px 8px ${t.accent}30` : 'none';
      }}
    >
      {icon}
      {children}
    </button>
  );
}

const icons = {
  image: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  ),
  copy: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  ),
  share: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  plus: (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
};

// ========================================
// /create
// ========================================
function CreatePage({ t, theme, onThemeChange }) {
  const [fontIdx, setFontIdx] = useState(0);
  const [fontSize, setFontSize] = useState(18);
  const [bold, setBold] = useState(false);
  const [lhIdx, setLhIdx] = useState(1);
  const [colorIdx, setColorIdx] = useState(0);
  const [nickname, setNickname] = useState('');
  const [advOpen, setAdvOpen] = useState(false);
  const [mobileTab, setMobileTab] = useState('form');
  const isMobile = useIsMobile();

  const cp = colorPresets[colorIdx];
  const fp = fontPresets[fontIdx];
  const lh = lineHeightOpts[lhIdx];

  const settings = {
    fontFamily: fp.value,
    fontDisplayName: fp.displayName,
    fontSize,
    bold,
    lineHeight: lh.value,
    fg: cp.fg,
    bg: cp.bg,
    accent: cp.accent,
    nickname,
  };

  const formContent = (
    <>
      <FormRow label="フォント" t={t}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
            gap: 8,
          }}
        >
          {fontPresets.map((p, i) => (
            <FontChip
              key={i}
              preset={p}
              isSelected={fontIdx === i}
              onClick={() => setFontIdx(i)}
              t={t}
            />
          ))}
        </div>
      </FormRow>

      <FormRow label="文字サイズ" t={t}>
        <CustomSlider
          value={fontSize}
          onChange={setFontSize}
          min={12}
          max={36}
          step={1}
          unit="px"
          t={t}
        />
      </FormRow>

      <FormRow label="太字" t={t}>
        <BoldToggle checked={bold} onChange={setBold} t={t} />
      </FormRow>

      <FormRow label="行間" t={t}>
        <div
          role="radiogroup"
          aria-label="行間"
          style={{ display: 'flex', gap: 8 }}
        >
          {lineHeightOpts.map((opt, i) => (
            <LineHeightChip
              key={i}
              opt={opt}
              isSelected={lhIdx === i}
              onClick={() => setLhIdx(i)}
              t={t}
            />
          ))}
        </div>
      </FormRow>

      <FormRow label="配色" t={t}>
        <div style={{ marginBottom: 10 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: t.textMid,
              marginBottom: 6,
            }}
          >
            Light
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {colorPresets.slice(0, 5).map((p, i) => (
              <ColorChip
                key={i}
                preset={p}
                isSelected={colorIdx === i}
                onClick={() => setColorIdx(i)}
                t={t}
              />
            ))}
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: t.textMid,
              marginBottom: 6,
            }}
          >
            Dark
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {colorPresets.slice(5).map((p, i) => (
              <ColorChip
                key={i + 5}
                preset={p}
                isSelected={colorIdx === i + 5}
                onClick={() => setColorIdx(i + 5)}
                t={t}
              />
            ))}
          </div>
        </div>
        <div
          style={{
            padding: '10px 14px',
            borderRadius: 8,
            background: t.surfaceAlt,
            border: `1px solid ${t.border}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: 12,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 6,
              background: cp.bg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${t.border}`,
            }}
          >
            <span style={{ color: cp.fg, fontWeight: 700, fontSize: 13 }}>
              A
            </span>
          </div>
          <div>
            <div style={{ fontWeight: 600, color: t.text }}>{cp.name}</div>
            <div
              style={{
                color: t.textMid,
                fontFamily: 'monospace',
                fontSize: 10,
              }}
            >
              fg {cp.fg} / bg {cp.bg}
            </div>
          </div>
        </div>
      </FormRow>

      <FormRow
        label="ニックネーム"
        description="カードに表示する名前です。空欄でも作成できます。"
        t={t}
      >
        <input
          type="text"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="例: たろう"
          style={{
            width: '100%',
            padding: '10px 14px',
            fontSize: 14,
            background: t.surface,
            color: t.text,
            border: `1.5px solid ${t.border}`,
            borderRadius: 10,
            outline: 'none',
            boxSizing: 'border-box',
            fontFamily: '"Zen Kaku Gothic New", sans-serif',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = t.accent;
            e.target.style.boxShadow = `0 0 0 3px ${t.accentSoft}`;
          }}
          onBlur={(e) => {
            e.target.style.borderColor = t.border;
            e.target.style.boxShadow = 'none';
          }}
        />
      </FormRow>

      <div style={{ marginBottom: 24 }}>
        <button
          onClick={() => setAdvOpen(!advOpen)}
          aria-expanded={advOpen}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: 12,
            color: t.textMid,
            padding: '4px 0',
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            outline: 'none',
          }}
          onFocus={(e) => {
            e.target.style.textDecoration = 'underline';
          }}
          onBlur={(e) => {
            e.target.style.textDecoration = 'none';
          }}
        >
          <span
            style={{
              display: 'inline-block',
              transition: 'transform 0.2s',
              transform: advOpen ? 'rotate(90deg)' : 'rotate(0)',
              fontSize: 10,
            }}
          >
            &#9654;
          </span>
          詳細設定
        </button>
        {advOpen && (
          <div
            style={{
              marginTop: 12,
              padding: 16,
              background: t.surfaceAlt,
              borderRadius: 10,
              border: `1px solid ${t.border}`,
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 12,
            }}
          >
            {[
              { l: 'fontFamily', v: fp.value },
              { l: 'fontSize', v: fontSize },
              { l: 'fontWeight', v: bold ? 700 : 400 },
              { l: 'lineHeight', v: lh.value },
              { l: 'foreground', v: cp.fg },
              { l: 'background', v: cp.bg },
            ].map((f) => (
              <div key={f.l}>
                <label
                  style={{
                    fontSize: 10,
                    color: t.textMid,
                    fontFamily: 'monospace',
                    display: 'block',
                    marginBottom: 2,
                  }}
                >
                  {f.l}
                </label>
                <input
                  readOnly
                  value={String(f.v)}
                  style={{
                    width: '100%',
                    padding: '6px 8px',
                    fontSize: 12,
                    background: t.surface,
                    color: t.text,
                    border: `1px solid ${t.border}`,
                    borderRadius: 6,
                    fontFamily: 'monospace',
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <ActionButton
        primary
        onClick={() => {}}
        t={t}
        style={{ width: '100%', padding: '14px 0', fontSize: 15 }}
      >
        カードを作成する
      </ActionButton>
    </>
  );

  const previewContent = (
    <div>
      <div
        style={{
          background: `linear-gradient(135deg, ${t.surfaceAlt}, ${t.bg})`,
          borderRadius: 16,
          padding: isMobile ? 28 : 40,
          border: `1px solid ${t.border}`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: isMobile ? 280 : 340,
        }}
      >
        <MeishiCard settings={settings} compact={isMobile} />
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: t.bg, color: t.text }}>
      <header
        style={{
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1px solid ${t.border}`,
          background: t.surface,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            fontFamily: '"Zen Kaku Gothic New", sans-serif',
            color: t.text,
          }}
        >
          MyYomuMoji
        </span>
        <ThemeSwitch theme={theme} onChange={onThemeChange} t={t} />
      </header>

      {isMobile && (
        <div
          role="tablist"
          aria-label="表示切替"
          style={{
            display: 'flex',
            borderBottom: `1px solid ${t.border}`,
            background: t.surface,
          }}
        >
          {[
            { key: 'form', label: '設定' },
            { key: 'preview', label: 'プレビュー' },
          ].map((tab) => {
            const active = mobileTab === tab.key;
            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={active}
                onClick={() => setMobileTab(tab.key)}
                style={{
                  flex: 1,
                  padding: '12px 0',
                  fontSize: 14,
                  fontWeight: active ? 700 : 400,
                  color: active ? t.accent : t.textMid,
                  background: 'transparent',
                  border: 'none',
                  borderBottom: active
                    ? `2.5px solid ${t.accent}`
                    : '2.5px solid transparent',
                  cursor: 'pointer',
                  outline: 'none',
                  fontFamily: '"Zen Kaku Gothic New", sans-serif',
                }}
                onFocus={(e) => {
                  e.target.style.boxShadow = `inset ${t.focusRing}`;
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = 'none';
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div
        style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '20px 16px',
          ...(!isMobile
            ? { display: 'flex', gap: 28, alignItems: 'flex-start' }
            : {}),
        }}
      >
        <div
          style={{
            ...(isMobile
              ? { display: mobileTab === 'form' ? 'block' : 'none' }
              : { flex: '1 1 420px', minWidth: 300 }),
          }}
        >
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              marginBottom: 4,
              fontFamily: '"Zen Kaku Gothic New", sans-serif',
              color: t.text,
            }}
          >
            あなたの読みやすさカードをつくる
          </h1>
          <p
            style={{
              fontSize: 13,
              color: t.textMid,
              marginBottom: 24,
              lineHeight: 1.6,
            }}
          >
            設定を選んで{isMobile ? '「プレビュー」タブで' : '右のカードで'}
            確認できます。
          </p>
          {formContent}
        </div>

        <div
          style={{
            ...(isMobile
              ? { display: mobileTab === 'preview' ? 'block' : 'none' }
              : {
                  flex: '1 1 380px',
                  minWidth: 300,
                  position: 'sticky',
                  top: 20,
                }),
          }}
        >
          {previewContent}
        </div>
      </div>
    </div>
  );
}

// ========================================
// /p/:id
// ========================================
function SharePage({ t, theme, onThemeChange }) {
  const [copied, setCopied] = useState(null);
  const mockId = 'm7x9kQ2p';
  const mockUrl = `https://myyomumoji.app/p/${mockId}`;

  const settings = {
    fontFamily: '"BIZ UDPGothic", sans-serif',
    fontDisplayName: 'UDゴシック',
    fontSize: 20,
    bold: true,
    lineHeight: 1.6,
    fg: '#0B1F3A',
    bg: '#EAF4FF',
    accent: '#2563eb',
    nickname: 'たろう',
  };

  const handleCopy = (text, type) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', background: t.bg, color: t.text }}>
      <header
        style={{
          padding: '10px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1px solid ${t.border}`,
          background: t.surface,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 700,
            fontFamily: '"Zen Kaku Gothic New", sans-serif',
            color: t.text,
          }}
        >
          MyYomuMoji
        </span>
        <ThemeSwitch theme={theme} onChange={onThemeChange} t={t} />
      </header>

      <div style={{ maxWidth: 560, margin: '0 auto', padding: '28px 16px' }}>
        <div
          style={{
            background: `linear-gradient(135deg, ${t.surfaceAlt}, ${t.bg})`,
            borderRadius: 16,
            padding: 32,
            border: `1px solid ${t.border}`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <MeishiCard settings={settings} />
        </div>

        <div
          style={{
            background: t.surface,
            borderRadius: 12,
            padding: 16,
            border: `1px solid ${t.border}`,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 10,
                  color: t.textLight,
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                }}
              >
                ID
              </span>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  fontFamily: 'monospace',
                  color: t.text,
                }}
              >
                {mockId}
              </div>
            </div>
            <ActionButton
              onClick={() => handleCopy(mockId, 'id')}
              icon={icons.copy}
              t={t}
            >
              {copied === 'id' ? 'コピー済み' : 'IDをコピー'}
            </ActionButton>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 10px',
              borderRadius: 6,
              background: t.surfaceAlt,
            }}
          >
            <code
              style={{
                flex: 1,
                fontSize: 11,
                color: t.textMid,
                fontFamily: 'monospace',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {mockUrl}
            </code>
            <ActionButton
              primary
              onClick={() => handleCopy(mockUrl, 'url')}
              icon={icons.copy}
              t={t}
            >
              {copied === 'url' ? 'コピー済み' : 'URLをコピー'}
            </ActionButton>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 8,
            marginBottom: 8,
          }}
        >
          <ActionButton
            onClick={() => {}}
            icon={icons.image}
            t={t}
            style={{ width: '100%' }}
          >
            画像で保存
          </ActionButton>
          <ActionButton
            onClick={() => {}}
            icon={icons.share}
            t={t}
            style={{ width: '100%' }}
          >
            SNSでシェア
          </ActionButton>
        </div>
        <ActionButton
          onClick={() => {}}
          icon={icons.plus}
          t={t}
          style={{ width: '100%' }}
        >
          新しいカードを作成する
        </ActionButton>

        {copied && (
          <div
            role="status"
            aria-live="polite"
            style={{
              position: 'fixed',
              bottom: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              background: t.text,
              color: t.bg,
              padding: '10px 20px',
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 500,
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              zIndex: 999,
            }}
          >
            コピーしました
          </div>
        )}
      </div>
    </div>
  );
}

const DemoPageByClaude = (): React.ReactNode => {
  const [appTheme, setAppTheme] = useState('system');
  const [resolved, setResolved] = useState('light');
  const [page, setPage] = useState('create');

  useEffect(() => {
    if (appTheme === 'system') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      setResolved(mq.matches ? 'dark' : 'light');
      const h = (e) => setResolved(e.matches ? 'dark' : 'light');
      mq.addEventListener('change', h);
      return () => mq.removeEventListener('change', h);
    }
    setResolved(appTheme);
  }, [appTheme]);

  const t = th[resolved];

  return (
    <div style={{ fontFamily: '"Zen Kaku Gothic New", sans-serif' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 6,
          padding: '6px 12px',
          background: resolved === 'dark' ? '#0a0908' : '#f5f5f4',
          borderBottom: `1px solid ${t.border}`,
          fontSize: 11,
        }}
      >
        <span style={{ color: t.textLight, marginRight: 4 }}>DEMO</span>
        {[
          { k: 'create', l: '/create' },
          { k: 'share', l: '/p/:id' },
        ].map((p) => (
          <button
            key={p.k}
            onClick={() => setPage(p.k)}
            style={{
              padding: '3px 10px',
              fontSize: 11,
              fontWeight: page === p.k ? 700 : 400,
              background: page === p.k ? t.accent : 'transparent',
              color: page === p.k ? '#fff' : t.textLight,
              border: 'none',
              borderRadius: 4,
              cursor: 'pointer',
              fontFamily: 'monospace',
            }}
          >
            {p.l}
          </button>
        ))}
      </div>
      {page === 'create' ? (
        <CreatePage t={t} theme={appTheme} onThemeChange={setAppTheme} />
      ) : (
        <SharePage t={t} theme={appTheme} onThemeChange={setAppTheme} />
      )}
    </div>
  );
};
export default DemoPageByClaude;
