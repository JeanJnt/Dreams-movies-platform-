"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { CinemaEvent } from "@/lib/agenda";
import { EventForm, type FilmHit, type Member } from "./EventForm";

/*
 * Un bouton qui ouvre le formulaire de séance dans une fenêtre : pour modifier une séance (event),
 * ou en planifier une nouvelle depuis la fiche d'un film (film).
 */
export function EventDialog({
  event,
  film,
  defaultDate,
  members = [],
  className = "btn",
  label,
  children,
}: {
  event?: CinemaEvent;
  film?: FilmHit;
  defaultDate: string;
  members?: Member[];
  className?: string;
  label?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  // Échap ferme la fenêtre ; la page derrière ne défile plus
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const heading = event ? "Modifier la séance" : "Planifier une séance";

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} aria-label={label}>
        {children}
      </button>
      {/* rendu sur <body> : la page animée crée un contexte d'empilement qui la placerait sous la barre de navigation */}
      {open &&
        createPortal(
          <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/80 md:items-center" onClick={() => setOpen(false)}>
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="seance-titre"
              className="flex max-h-[92svh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-border bg-surface md:rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-border p-5">
                <h2 id="seance-titre" className="font-display text-[1.7rem] leading-none md:text-[2rem]">
                  {heading}
                </h2>
                <button type="button" onClick={() => setOpen(false)} className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border" aria-label="Fermer">
                  ✕
                </button>
              </div>
              <div className="overflow-y-auto p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <EventForm event={event} initialFilm={film} defaultDate={event?.startsAt.slice(0, 10) ?? defaultDate} members={members} startOpen onDone={() => setOpen(false)} />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
