/*
 * Les thèmes de Dreams.
 *   Les couleurs : « Noir et blanc » (argent, par défaut), « Noir et rouge » et « Noir et lilas ».
 *     Seules la couleur d'action, les repères et la matière du logo changent (voir globals.css, html[data-theme=…]).
 *   Les films : six thèmes, chacun tiré d'un film (couleurs, police des titres, image de fond, un motif) — voir film-themes.css
 *     et design-system/dreams-movies/themes-films.md pour les recherches et les sources des images.
 * Le choix est gardé dans le cookie dm-theme, lu par le serveur : la page s'affiche directement dans le bon thème.
 * bar : la couleur de la barre d'état (Android) et de la barre de titre de l'appli installée.
 * icon : l'étoile de l'appli quand l'icône « suit le thème ».
 * Commun au serveur et au navigateur.
 */
export const THEMES = [
  { key: "argent", group: "couleur", label: "Noir et blanc", short: "Blanc", swatch: "linear-gradient(135deg,#000 50%,#ecebe7 50%)", bar: "#000000", scheme: "dark", icon: "argent" },
  { key: "rouge", group: "couleur", label: "Noir et rouge", short: "Rouge", swatch: "linear-gradient(135deg,#000 50%,#ff1f2e 50%)", bar: "#000000", scheme: "dark", icon: "rouge" },
  { key: "lilas", group: "couleur", label: "Noir et lilas", short: "Lilas", swatch: "linear-gradient(135deg,#000 50%,#c9a8ff 50%)", bar: "#000000", scheme: "dark", icon: "lilas" },
  {
    key: "vent",
    group: "film",
    label: "Le vent se lève",
    short: "Le vent se lève",
    film: "Hayao Miyazaki, 2013",
    swatch: "linear-gradient(180deg,#3d8fd6 0 55%,#fbf8ee 55% 72%,#4f9a3a 72%)",
    bar: "#3d8fd6",
    scheme: "light",
    icon: "argent",
  },
  {
    key: "yume",
    group: "film",
    label: "Rêves",
    short: "Rêves",
    film: "Akira Kurosawa, 1990",
    swatch: "linear-gradient(180deg,#14246b 0 50%,#f2c230 50% 80%,#0b0b0b 80%)",
    bar: "#0f1a4d",
    scheme: "dark",
    icon: "argent",
  },
  {
    key: "closeup",
    group: "film",
    label: "Close-Up",
    short: "Close-Up",
    film: "Abbas Kiarostami, 1990",
    swatch: "linear-gradient(180deg,#ece5d6 0 60%,#c8161d 60% 78%,#141210 78%)",
    bar: "#ece5d6",
    scheme: "light",
    icon: "rouge",
  },
  {
    key: "lynch",
    group: "film",
    label: "Twin Peaks",
    short: "Twin Peaks",
    film: "David Lynch, 1992",
    swatch: "repeating-linear-gradient(135deg,#0b0b0b 0 4px,#f1ece1 4px 8px) bottom/100% 30% no-repeat,#9e0f16",
    bar: "#1a0304",
    scheme: "dark",
    icon: "rouge",
  },
  {
    key: "mood",
    group: "film",
    label: "In the Mood for Love",
    short: "In the Mood",
    film: "Wong Kar-wai, 2000",
    swatch: "linear-gradient(180deg,#7a1620 0 55%,#e0a84e 55% 75%,#1d3b34 75%)",
    bar: "#22080b",
    scheme: "dark",
    icon: "rouge",
  },
  {
    key: "lily",
    group: "film",
    label: "All About Lily Chou-Chou",
    short: "Lily Chou-Chou",
    film: "Shunji Iwai, 2001",
    swatch: "linear-gradient(180deg,#f2f5ec 0 28%,#5fae22 28% 72%,#050605 72%)",
    bar: "#f2f5ec",
    scheme: "light",
    icon: "argent",
  },
] as const;
export type ThemeKey = (typeof THEMES)[number]["key"];
export type Theme = (typeof THEMES)[number];

export const themeFrom = (value: string | undefined): ThemeKey => THEMES.find((t) => t.key === value)?.key ?? "argent";
export const themeOf = (key: ThemeKey): Theme => THEMES.find((t) => t.key === key)!;

// L'attribut data-theme de la page : absent pour le thème par défaut
export const themeAttr = (t: ThemeKey) => (t === "argent" ? undefined : t);

/*
 * L'icône de l'appli (onglet, écran d'accueil, Dock, Android) : par défaut elle suit le thème, mais on peut en choisir une
 * autre dans les réglages. Gardée dans le cookie dm-icon. Chaque logo a ses fichiers dans public/ (scripts/make-icons.mjs).
 */
export const APP_ICONS = [
  { key: "argent", label: "Argent" },
  { key: "rouge", label: "Rouge" },
  { key: "lilas", label: "Lilas" },
] as const;
export type AppIconKey = (typeof APP_ICONS)[number]["key"];
export type IconChoice = AppIconKey | "auto";

export const iconChoiceFrom = (value: string | undefined): IconChoice => APP_ICONS.find((i) => i.key === value)?.key ?? "auto";

// Suffixe des fichiers d'icône (public/icon-192-rouge.png…) : rien pour l'argent
const suffix = (icon: AppIconKey) => (icon === "argent" ? "" : `-${icon}`);

// Le suffixe des fichiers de l'icône à montrer, d'après le thème et le choix d'icône
export const appIconSuffix = (theme: ThemeKey, choice: IconChoice) => suffix(choice === "auto" ? themeOf(theme).icon : choice);
