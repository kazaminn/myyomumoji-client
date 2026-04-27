import { Moon, Monitor, Sun } from "lucide-react";
import { Link, Outlet } from "react-router-dom";
import { Radio, RadioGroup } from "react-aria-components";
import { tv } from "@/lib/tv";
import { focusRing } from "@/lib/variants";
import { MyToastRegion } from "@/components/aria/Toast";
import { Footer } from "@/components/layout/Footer";
import { useDarkMode, type ThemeMode } from "@/hooks/useDarkMode";

const themeRadio = tv({
  extend: focusRing,
  base: "flex h-7 w-8 cursor-default items-center justify-center rounded-md border-none transition-all duration-200 [-webkit-tap-highlight-color:transparent]",
  variants: {
    isSelected: {
      false: "bg-transparent text-muted",
      true: "bg-surface text-primary shadow-sm",
    },
  },
});

function ThemeSwitch({
  mode,
  onModeChange,
}: {
  mode: ThemeMode;
  onModeChange: (mode: ThemeMode) => void;
}) {
  return (
    <RadioGroup
      aria-label="テーマ切替"
      orientation="horizontal"
      value={mode}
      onChange={(v) => onModeChange(v as ThemeMode)}
      className="flex rounded-lg border border-main bg-surface p-0.5"
    >
      <Radio value="light" aria-label="Light" className={(rp) => themeRadio(rp)}>
        {({ isSelected }) => (
          <Sun className="h-3.5 w-3.5" strokeWidth={isSelected ? 2.5 : 2} />
        )}
      </Radio>
      <Radio value="system" aria-label="System" className={(rp) => themeRadio(rp)}>
        {({ isSelected }) => (
          <Monitor className="h-3.5 w-3.5" strokeWidth={isSelected ? 2.5 : 2} />
        )}
      </Radio>
      <Radio value="dark" aria-label="Dark" className={(rp) => themeRadio(rp)}>
        {({ isSelected }) => (
          <Moon className="h-3.5 w-3.5" strokeWidth={isSelected ? 2.5 : 2} />
        )}
      </Radio>
    </RadioGroup>
  );
}

export function AppLayout() {
  const { mode, setMode } = useDarkMode();

  return (
    <div className="flex min-h-screen flex-col bg-base text-body">
      <header className="flex items-center justify-between border-b border-main bg-surface px-5 py-2.5">
        <Link to="/" className="text-[15px] font-bold text-body no-underline">
          MyYomuMoji
        </Link>
        <ThemeSwitch mode={mode} onModeChange={setMode} />
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MyToastRegion />
    </div>
  );
}
