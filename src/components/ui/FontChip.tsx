import { Radio, type RadioProps } from "react-aria-components";
import { tv } from "@/lib/tv";
import { focusRing } from "@/lib/variants";

interface FontChipProps extends Omit<RadioProps, "children"> {
  label: string;
  sub: string;
  fontFamily: string;
}

const chip = tv({
  extend: focusRing,
  base: "flex cursor-default flex-col items-center gap-1 rounded-[10px] border-[1.5px] px-2 py-2.5 transition-all duration-200 [-webkit-tap-highlight-color:transparent]",
  variants: {
    isSelected: {
      false: "border-main bg-surface",
      true: "border-2 border-primary bg-primary/5",
    },
  },
});

const labelStyle = tv({
  base: "whitespace-nowrap text-[10px] transition",
  variants: {
    isSelected: {
      false: "font-normal text-muted",
      true: "font-semibold text-primary",
    },
  },
});

export function FontChip({ label, sub, fontFamily, ...props }: FontChipProps) {
  return (
    <Radio
      {...props}
      className={(renderProps) => chip(renderProps)}
    >
      {(renderProps) => (
        <>
          <span
            className="text-[22px] leading-none text-body font-medium"
            style={{ fontFamily }}
          >
            あ
          </span>
          <span className={labelStyle(renderProps)}>{label}</span>
          <span className="whitespace-nowrap text-[8px] text-muted">
            {sub}
          </span>
        </>
      )}
    </Radio>
  );
}
