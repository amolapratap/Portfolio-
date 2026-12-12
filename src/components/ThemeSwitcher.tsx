"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, Palette, Sun, Sparkles } from "lucide-react";
import { DEFAULT_THEME, THEMES, getThemeMeta } from "@/data/themes";
import { useTheme } from "./ThemeProvider";

const emptySubscribe = () => () => {};

export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const displayTheme = isHydrated ? theme : DEFAULT_THEME;
  const activeMeta = getThemeMeta(displayTheme);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (compact) {
    return (
      <div className="space-y-2">
        <p className="font-mono text-[10px] tracking-widest text-ink-dim uppercase">
          Interface Theme
        </p>
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map((item) => {
            const active = item.id === displayTheme;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTheme(item.id)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-md border px-3 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "border-accent bg-accent/15 font-semibold text-accent"
                    : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/20"
                  style={{ backgroundColor: item.swatch }}
                />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Change theme (current: ${activeMeta.label})`}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-2.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/45 hover:text-ink"
      >
        <span
          aria-hidden="true"
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: activeMeta.swatch }}
        />
        <Palette className="h-3.5 w-3.5" />
        <span className="hidden lg:inline">{activeMeta.shortLabel}</span>
      </button>

      {open ? (
        <div
          role="listbox"
          aria-label="Select interface theme"
          className="absolute right-0 z-[60] mt-2 w-52 overflow-hidden rounded-xl border border-line-strong bg-surface p-1.5 shadow-2xl backdrop-blur-xl"
        >
          <div className="px-2.5 py-1.5 font-mono text-[10px] tracking-widest text-ink-dim uppercase">
            Select Theme
          </div>
          {THEMES.map((item) => {
            const active = item.id === displayTheme;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setTheme(item.id);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                  active
                    ? "bg-accent/15 font-semibold text-accent"
                    : "text-ink-muted hover:bg-elevated hover:text-ink"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-full border border-black/20"
                    style={{ backgroundColor: item.swatch }}
                  />
                  <span>{item.label}</span>
                </span>
                {active ? (
                  <Check className="h-3.5 w-3.5 text-accent" />
                ) : item.mode === "light" ? (
                  <Sun className="h-3.5 w-3.5 opacity-60" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5 opacity-40" />
                )}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
