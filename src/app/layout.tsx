import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Bungee, Fraunces, Jost, Kaisei_Decol, Lalezar, Limelight, Shippori_Mincho } from "next/font/google";
import { cookies } from "next/headers";
import { Footer } from "@/components/Footer";
import { LilyGlitch } from "@/components/LilyGlitch";
import { Nav } from "@/components/Nav";
import { PwaSetup } from "@/components/PwaSetup";
import { NavProgress } from "@/components/motion/NavProgress";
import { PageTransition } from "@/components/motion/PageTransition";
import { Splash } from "@/components/loading/Splash";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { unseenAlerts } from "@/lib/alerts";
import { currentUser } from "@/lib/auth";
import { appIconSuffix, iconChoiceFrom, themeAttr, themeFrom, themeOf } from "@/lib/themes";
import "./globals.css";
import "./film-themes.css";

/*
 * Identité Dreams Movies (voir design-system/dreams-movies/MASTER.md)
 *   Bungee — titres : des capitales d'enseigne, massives, comme le fronton lumineux d'un cinéma.
 *   Jost — interface, texte courant et génériques : la géométrique « à la Futura » des éditions de cinéma.
 *   Bodoni Moda — réservée aux jaquettes de « La Collection Dreams » (objets du film, indépendants du site et du thème).
 */
const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], display: "swap" });
const bungee = Bungee({ variable: "--font-bungee", subsets: ["latin"], weight: "400", display: "swap" });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });
// Les polices des thèmes de films (film-themes.css) : pas de préchargement, le navigateur ne les télécharge que si le thème les utilise
const kaisei = Kaisei_Decol({ variable: "--font-kaisei", subsets: ["latin"], weight: ["700"], display: "swap", preload: false });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["italic"], weight: "variable", axes: ["SOFT", "WONK"], display: "swap", preload: false });
const lalezar = Lalezar({ variable: "--font-lalezar", subsets: ["latin"], weight: "400", display: "swap", preload: false });
const limelight = Limelight({ variable: "--font-limelight", subsets: ["latin"], weight: "400", display: "swap", preload: false });
const shippori = Shippori_Mincho({ variable: "--font-shippori", subsets: ["latin"], weight: ["400", "500", "700"], display: "swap", preload: false });
const themeFonts = [kaisei, fraunces, lalezar, limelight, shippori].map((f) => f.variable).join(" ");

// L'icône (étoile argent, rouge ou lilas) suit le thème, sauf si une autre est choisie dans les réglages : dans l'onglet comme sur l'écran d'accueil
export async function generateMetadata(): Promise<Metadata> {
  const jar = await cookies();
  const r = appIconSuffix(themeFrom(jar.get("dm-theme")?.value), iconChoiceFrom(jar.get("dm-icon")?.value));
  return {
    title: { default: "Dreams Movies", template: "%s · Dreams Movies" },
    description: "Le journal de cinéma entre amis : films vus, critiques, collection de DVD, séances et statistiques.",
    appleWebApp: { capable: true, title: "Dreams", statusBarStyle: "black-translucent" },
    formatDetection: { telephone: false },
    applicationName: "Dreams Movies",
    icons: {
      icon: [
        { url: `/brand/icone${r}.svg`, type: "image/svg+xml" },
        { url: `/icon-192${r}.png`, sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: `/apple-icon${r}.png`, sizes: "180x180" }],
    },
  };
}

// La barre d'état et le schéma clair ou sombre suivent le thème (Le vent se lève et Close-Up sont clairs)
export async function generateViewport(): Promise<Viewport> {
  const theme = themeOf(themeFrom((await cookies()).get("dm-theme")?.value));
  return { themeColor: theme.bar, viewportFit: "cover", colorScheme: theme.scheme };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const user = await currentUser();
  const alerts = user ? await unseenAlerts() : 0;
  // le thème choisi (noir et blanc par défaut), posé dès le rendu serveur
  const theme = themeAttr(themeFrom((await cookies()).get("dm-theme")?.value));
  // Lily Chou-Chou : la signature du forum sous les titres, « 《 投稿者：pseudo 》 » (lue par film-themes.css)
  const handle = (user?.username ?? user?.name ?? "").replace(/["\\\n\r]/g, "").slice(0, 40);
  return (
    <html
      lang="fr"
      data-theme={theme}
      className={`${bodoni.variable} ${bungee.variable} ${jost.variable} ${themeFonts}`}
      style={handle ? ({ "--lily-handle": `"《 投稿者：${handle} 》"` } as React.CSSProperties) : undefined}
    >
      <body className="antialiased">
        <LilyGlitch />
        {/* L'image et le motif des thèmes de films (vides pour les autres thèmes) : derrière tout, fixes */}
        <div className="theme-backdrop" aria-hidden />
        <div className="theme-grain" aria-hidden />
        <Splash />
        <PwaSetup />
        <SmoothScroll />
        <NavProgress />
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        {/* La navigation n'apparaît qu'une fois connecté */}
        {user && <Nav alerts={alerts} user={{ id: user.id, name: user.username ?? user.name, isAdmin: user.isAdmin }} />}
        <main id="contenu" tabIndex={-1} className="mx-auto max-w-[1480px] px-[var(--gutter)] pb-safe outline-none">
          <PageTransition>{children}</PageTransition>
        </main>
        {user && <Footer />}
      </body>
    </html>
  );
}
