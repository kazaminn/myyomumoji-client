import {
  Disclosure,
  DisclosureHeader,
  DisclosurePanel,
} from "@/components/aria/Disclosure";
import { NumberField } from "@/components/aria/NumberField";
import { TextField } from "@/components/aria/TextField";
import { ColorField } from "@/components/aria/ColorField";
import { parseColor } from "react-aria-components";

export interface AdvancedValues {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  foreground: string;
  background: string;
}

interface AdvancedSettingsProps {
  values: AdvancedValues;
  onChange: (field: keyof AdvancedValues, value: string | number) => void;
}

export function AdvancedSettings({ values, onChange }: AdvancedSettingsProps) {
  return (
    <Disclosure>
      <DisclosureHeader>詳細設定</DisclosureHeader>
      <DisclosurePanel>
        <div className="grid grid-cols-2 gap-3">
          <TextField
            label="fontFamily"
            value={values.fontFamily}
            isReadOnly
            className="col-span-2"
          />
          <NumberField
            label="fontSize"
            value={values.fontSize}
            minValue={8}
            maxValue={128}
            onChange={(v) => onChange("fontSize", v)}
          />
          <NumberField
            label="fontWeight"
            value={values.fontWeight}
            minValue={100}
            maxValue={900}
            step={100}
            onChange={(v) => onChange("fontWeight", v)}
          />
          <NumberField
            label="lineHeight"
            value={values.lineHeight}
            minValue={1.0}
            maxValue={3.0}
            step={0.1}
            formatOptions={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
            onChange={(v) => onChange("lineHeight", v)}
          />
          <div className="flex flex-col gap-1">
            <ColorField
              label="foreground"
              value={safeParseColor(values.foreground)}
              onChange={(c) => {
                if (c) onChange("foreground", c.toString("hex"));
              }}
            />
          </div>
          <div className="flex flex-col gap-1">
            <ColorField
              label="background"
              value={safeParseColor(values.background)}
              onChange={(c) => {
                if (c) onChange("background", c.toString("hex"));
              }}
            />
          </div>
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}

function safeParseColor(hex: string) {
  try {
    return parseColor(hex);
  } catch {
    return parseColor("#000000");
  }
}
