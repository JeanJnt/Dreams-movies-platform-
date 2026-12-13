"use client";

import { useEffect, useState } from "react";
import { APP_ICONS, appIconSuffix, iconChoiceFrom, themeAttr, themeFrom, themeOf, THEMES, type IconChoice, type ThemeKey } from "@/lib/themes";

const cookie = (name: string) => document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1];
const setCookie = (name: string, value: string) => (document.cookie = `${name}=${value}; path=/; max-age=31536000; samesite=lax`);

// L'icône de l'onglet et de l'écran d'accueil change tout de suite (thème ou choix d'icône), et le manifeste est relu
function refreshIcons() {
  const theme = themeFrom(cookie("dm-theme"));
  const choice = iconChoiceFrom(cookie("dm-icon"));
  const r = appIconSuffix(theme, choice);
  document.querySelectorAll<HTMLLinkElement>("link[rel~=icon]").forEach((l) => {
    l.href = l.type === "image/svg+xml" ? `/brand/icone${r}.svg` : `/icon-192${r}.png`;
  });
  document.querySelectorAll<HTMLLinkElement>("link[rel=apple-touch-icon]").forEach((l) => (l.href = `/apple-icon${r}.png`));
  document.querySelectorAll<HTMLLinkElement>("link[rel=manifest]").forEach((l) => (l.href = `/manifest.webmanifest?t=${theme}&i=${choice}`));
}

// Le choix du thème (voir lib/themes.ts) : gardé dans un cookie (1 an), lu par le serveur.
export function applyTheme(t: ThemeKey) {
  setCookie("dm-theme", t);
  const root = document.documentElement;
  const swap = () => {
    const attr = themeAttr(t);
    if (attr) root.dataset.theme = attr;
    else delete root.dataset.theme;
    // barre d'état d'Android et barre de titre de l'appli installée aux couleurs du thème
    const theme = themeOf(t);
    document.querySelectorAll("meta[name=theme-color]").forEach((m) => m.setAttribute("content", theme.bar));
    root.style.colorScheme = theme.scheme;
  };
  // Un fondu enchaîné d'un thème à l'autre, quand le navigateur sait le faire
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(swap);
  else swap();
  refreshIcons();
}

const COLOURS = THEMES.filter((t) => t.group === "couleur");
const FILMS = THEMES.filter((t) => t.group === "film");

export function ThemeChoice({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<ThemeKey>("argent");
  useEffect(() => setTheme(themeFrom(document.documentElement.dataset.theme)), []);
  const choose = (k: ThemeKey) => {
    setTheme(k);
    applyTheme(k);
  };
  return (
    <div role="radiogroup" aria-label="Thème" className="space-y-3">
      <div className={`flex gap-1.5 ${compact ? "" : "flex-wrap"}`}>
        {COLOURS.map((t) => (
          <button
            key={t.key}
            role="radio"
            aria-label={t.label}
            aria-checked={theme === t.key}
            onClick={() => choose(t.key)}
            className={`flex min-h-10 flex-1 items-center gap-2.5 rounded-full px-3.5 text-[13.5px] whitespace-nowrap transition-colors ${theme === t.key ? "bg-[var(--accent-soft)] text-foreground ring-1 ring-[var(--line-3)]" : "text-muted ring-1 ring-[var(--line)] hover:text-foreground"}`}
          >
            <span className="size-4 shrink-0 rounded-full ring-1 ring-[var(--line-3)]" style={{ background: t.swatch }} aria-hidden />
            {/* dans le menu du profil, la place manque pour les noms complets */}
            {compact ? t.short : t.label}
          </button>
        ))}
      </div>
      {!compact && <p className="pt-2 text-[13px] text-muted">Un film, un thème</p>}
      <div className="grid grid-cols-2 gap-2">
        {FILMS.map((t) => (
          <button
            key={t.key}
            role="radio"
            aria-label={`${t.label}, ${t.film}`}
            aria-checked={theme === t.key}
            onClick={() => choose(t.key)}
            className={`group flex min-h-11 items-center gap-2.5 rounded-xl p-1.5 pr-3 text-left transition-colors ${theme === t.key ? "bg-[var(--accent-soft)] text-foreground ring-1 ring-[var(--line-3)]" : "text-muted ring-1 ring-[var(--line)] hover:text-foreground"}`}
          >
            {/* une petite affiche aux couleurs du film */}
            <span
              className={`shrink-0 rounded-[3px] ring-1 ring-[var(--line-2)] transition-transform duration-300 group-hover:-rotate-3 ${compact ? "h-8 w-6" : "h-12 w-9"}`}
              style={{ background: t.swatch }}
              aria-hidden
            />
            <span className="min-w-0">
              <span className={`block leading-tight ${compact ? "truncate text-[12.5px]" : "line-clamp-2 text-[14px]"}`}>{compact ? t.short : t.label}</span>
              {!compact && <span className="mt-0.5 block truncate text-[12px] text-muted">{t.film}</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Le choix de l'icône de l'appli : « Comme le thème », ou un logo précis, quel que soit le thème.
export function IconChoicePicker() {
  const [choice, setChoice] = useState<IconChoice>("auto");
  const [theme, setTheme] = useState<ThemeKey>("argent");
  useEffect(() => {
    setChoice(iconChoiceFrom(cookie("dm-icon")));
    setTheme(themeFrom(document.documentElement.dataset.theme));
  }, []);
  const options: { key: IconChoice; label: string; suffix: string }[] = [
    { key: "auto", label: "Comme le thème", suffix: appIconSuffix(theme, "auto") },
    ...APP_ICONS.map((i) => ({ key: i.key, label: i.label, suffix: appIconSuffix(theme, i.key) })),
  ];
  return (
    <div role="radiogroup" aria-label="Icône de l'appli" className="grid grid-cols-4 gap-3 sm:max-w-md">
      {options.map((o) => (
        <button
          key={o.key}
          role="radio"
          aria-checked={choice === o.key}
          onClick={() => {
            setChoice(o.key);
            setCookie("dm-icon", o.key);
            refreshIcons();
          }}
          className="group flex flex-col items-center gap-2 text-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/icon-192${o.suffix}.png`}
            alt=""
            className={`aspect-square w-full rounded-[22%] transition ${choice === o.key ? "ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--background)]" : "opacity-70 ring-1 ring-[var(--line-2)] group-hover:opacity-100"}`}
          />
          <span className={`text-[12.5px] leading-tight ${choice === o.key ? "text-foreground" : "text-muted"}`}>{o.label}</span>
        </button>
      ))}
    </div>
  );
}
