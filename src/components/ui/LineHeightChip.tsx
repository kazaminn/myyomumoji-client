import { Radio, type RadioProps } from "react-aria-components";
import { tv } from "@/lib/tv";
import { focusRing } from "@/lib/variants";

interface LineHeightChipProps extends Omit<RadioProps, "children"> {
  label: string;
  /** tight=1.3, normal=1.6, loose=2.0 */
  lineHeightValue: number;
}

const chip = tv({
  extend: focusRing,
  base: "flex flex-1 cursor-default flex-col items-center gap-1.5 rounded-[10px] border-[1.5px] px-2 py-2.5 transition-all duration-200 [-webkit-tap-highlight-color:transparent]",
  variants: {
    isSelected: {
      false: "border-main bg-surface",
      true: "border-2 border-primary bg-primary/5",
    },
  },
});

const labelStyle = tv({
  base: "text-[11px] transition",
  variants: {
    isSelected: {
      false: "font-normal text-muted",
      true: "font-semibold text-primary",
    },
  },
});

const iconStyle = tv({
  base: "transition-colors",
  variants: {
    isSelected: {
      false: "text-muted",
      true: "text-primary",
    },
  },
});

function LineGapIcon({
  gaps,
  isSelected,
}: {
  gaps: number[];
  isSelected: boolean;
}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={iconStyle({ isSelected })}
      aria-hidden="true"
    >
      {gaps.map((y, i) => (
        <rect
          key={i}
          x="3"
          y={y + 3}
          width="18"
          height="2"
          rx="1"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

function getGaps(value: number): number[] {
  if (value <= 1.3) return [0, 6, 12];
  if (value >= 2.0) return [0, 10, 20];
  return [0, 8, 16];
}

export function LineHeightChip({
  label,
  lineHeightValue,
  ...props
}: LineHeightChipProps) {
  const gaps = getGaps(lineHeightValue);

  return (
    <Radio
      {...props}
      className={(renderProps) => chip(renderProps)}
    >
      {(renderProps) => (
        <>
          <LineGapIcon gaps={gaps} isSelected={renderProps.isSelected} />
          <span className={labelStyle(renderProps)}>{label}</span>
        </>
      )}
    </Radio>
  );
}
