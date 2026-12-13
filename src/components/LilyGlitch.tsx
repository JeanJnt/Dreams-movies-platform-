"use client";

import { useEffect } from "react";

// Des octets japonais lus dans le mauvais encodage : « ìäçe »
const MOJIBAKE = "ÃÂ¢£¤¥¦§¨©ª«¬®¯°±²³µ¶·¸¹º»¼½¾¿ÀÁÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜÝÞßàáâãäåæçèéêëìíîïðñòóôõö÷øùúûüýþÿ";

function garble(text: string) {
  return [...text].map((c) => (c.trim() && Math.random() < 0.72 ? MOJIBAKE[Math.floor(Math.random() * MOJIBAKE.length)] : c)).join("");
}

/*
 * Thème « All About Lily Chou-Chou » : de temps en temps, le grand titre de la page se brouille un instant en mojibake,
 * comme les messages du forum dans le film. Le texte n'est jamais modifié : le brouillage est un calque (film-themes.css,
 * h1[data-glitching]::before) posé par-dessus. Rien ne se passe dans les autres thèmes, ni si l'on préfère moins d'animations.
 */
export function LilyGlitch() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const steps: ReturnType<typeof setTimeout>[] = [];
    const tick = () => {
      timer = setTimeout(tick, 7000 + Math.random() * 7000);
      if (document.documentElement.dataset.theme !== "lily" || document.visibilityState !== "visible") return;
      const h1 = document.querySelector<HTMLElement>("main h1");
      const text = h1?.textContent?.trim();
      if (!h1 || !text || text.length > 80) return;
      const on = () => {
        h1.dataset.glitch = garble(text);
        h1.setAttribute("data-glitching", "");
      };
      const off = () => h1.removeAttribute("data-glitching");
      // deux éclats, comme une image vidéo qui saute
      on();
      steps.push(setTimeout(off, 110), setTimeout(on, 190), setTimeout(off, 360));
    };
    timer = setTimeout(tick, 2500);
    return () => {
      clearTimeout(timer);
      steps.forEach(clearTimeout);
    };
  }, []);
  return null;
}
