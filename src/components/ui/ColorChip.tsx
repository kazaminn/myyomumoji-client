import { Check } from "lucide-react";
import { Radio, type RadioProps } from "react-aria-components";
import { tv } from "@/lib/tv";
import { focusRing } from "@/lib/variants";

interface ColorChipProps extends Omit<RadioProps, "children"> {
  name: string;
  fg: string;
  bg: string;
}

const chip = tv({
  extend: focusRing,
  base: "relative flex h-12 w-12 shrink-0 cursor-default items-center justify-center rounded-[10px] transition-all duration-200 [-webkit-tap-highlight-color:transparent]",
  variants: {
    isSelected: {
      false: "scale-100 shadow-sm",
      true: "scale-[1.08]",
    },
  },
});

function isLightBg(hex: string): boolean {
  const c = hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}

export function ColorChip({ name, fg, bg, ...props }: ColorChipProps) {
  const light = isLightBg(bg);

  return (
    <Radio
      {...props}
      aria-label={`${name}: 文字色 ${fg}、背景色 ${bg}`}
      className={(renderProps) => chip(renderProps)}
    >
      {({ isSelected }) => (
        <div
          className="flex h-full w-full items-center justify-center rounded-[inherit]"
          style={{
            background: bg,
            border: isSelected
              ? "2.5px solid var(--background-color-primary)"
              : `1.5px solid ${light ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.15)"}`,
            boxShadow: isSelected
              ? "0 0 0 3px color-mix(in srgb, var(--background-color-primary) 15%, transparent)"
              : "0 1px 3px rgba(0,0,0,0.08)",
          }}
        >
          <span
            className="text-base font-bold"
            style={{
              color: fg,
              fontFamily: '"Zen Kaku Gothic New", sans-serif',
            }}
          >
            Aa
          </span>
          {isSelected && (
            <div className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-primary">
              <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
            </div>
          )}
        </div>
      )}
    </Radio>
  );
}
