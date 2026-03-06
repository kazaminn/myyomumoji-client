export interface MeishiCardProps {
  fontFamily: string;
  fontDisplayName: string;
  fontSize: number;
  bold: boolean;
  lineHeight: number;
  fg: string;
  bg: string;
  accent?: string;
  nickname?: string;
  compact?: boolean;
}

function isLightColor(hex: string): boolean {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

export function MeishiCard({
  fontFamily,
  fontDisplayName,
  fontSize,
  bold,
  lineHeight,
  fg,
  bg,
  accent,
  nickname,
  compact = false,
}: MeishiCardProps) {
  const w = compact ? 280 : 340;
  const h = compact ? 172 : 214;
  const pad = compact ? 16 : 22;
  const isLight = isLightColor(bg);
  const accentColor = accent ?? fg;

  const lineHeightLabel =
    lineHeight <= 1.3
      ? " / 行間 狭め"
      : lineHeight >= 2.0
        ? " / 行間 広め"
        : "";

  return (
    <div
      style={{
        width: w,
        height: h,
        borderRadius: 14,
        background: bg,
        color: fg,
        padding: pad,
        display: "flex",
        flexDirection: "column",
        fontFamily,
        fontWeight: bold ? 700 : 400,
        lineHeight,
        position: "relative",
        overflow: "hidden",
        boxShadow: `0 1px 3px ${isLight ? "rgba(0,0,0,0.1)" : "rgba(0,0,0,0.4)"}, 0 8px 24px ${isLight ? "rgba(0,0,0,0.07)" : "rgba(0,0,0,0.5)"}, inset 0 1px 0 ${isLight ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.06)"}`,
        border: `1px solid ${isLight ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.08)"}`,
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
    >
      {/* 装飾円 */}
      <div
        style={{
          position: "absolute",
          top: -30,
          right: -30,
          width: compact ? 64 : 80,
          height: compact ? 64 : 80,
          borderRadius: "50%",
          background: accentColor,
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
          letterSpacing: "0.08em",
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
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginTop: compact ? 6 : 10,
        }}
      >
        {/* 左: 設定情報 */}
        <div style={{ fontSize: compact ? 10 : 11, opacity: 0.7, lineHeight: 1.5 }}>
          <div>{fontDisplayName}</div>
          <div>
            文字 {fontSize}px
            {bold ? " / 太字" : ""}
            {lineHeightLabel}
          </div>
        </div>
        {/* 右: ニックネーム */}
        {nickname && (
          <div
            style={{
              fontSize: compact ? 10 : 11,
              opacity: 0.6,
              textAlign: "right",
              maxWidth: "40%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {nickname}
          </div>
        )}
      </div>
    </div>
  );
}
