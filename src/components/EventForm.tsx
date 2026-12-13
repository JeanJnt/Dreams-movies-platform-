/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState, useTransition } from "react";
import { saveEventAction, searchMyFilmsAction } from "@/app/actions";
import type { CinemaEvent } from "@/lib/agenda";

export type FilmHit = { id: number; title: string; year: number | null; poster: string | null };
export type Member = { id: number; name: string };

const posterUrl = (p: string | null) => (!p ? null : p.startsWith("/media/") || p.startsWith("http") ? p : `https://image.tmdb.org/t/p/w92${p}`);

const PLACES = ["À la maison", "La Cinémathèque française", "Le Champo", "Le Grand Action", "Christine Cinéma Club", "Le Louxor", "MK2 Bibliothèque", "UGC Ciné Cité Les Halles", "Le Max Linder", "L'Archipel", "Le Reflet Médicis", "Studio des Ursulines"];

/*
 * Ajouter une séance (un film de ma base, une date, un lieu, avec qui), ou en modifier une (event).
 * members : les autres membres, qu'on peut inviter (la séance apparaît alors aussi dans leur agenda) ; seul l'organisateur choisit les invités.
 * startOpen : le formulaire s'affiche tout de suite (dans une fenêtre) ; onDone est appelé après l'enregistrement ou l'annulation.
 */
export function EventForm({
  initialFilm,
  defaultDate,
  members = [],
  event,
  startOpen,
  onDone,
}: {
  initialFilm?: FilmHit | null;
  defaultDate: string;
  members?: Member[];
  event?: CinemaEvent;
  startOpen?: boolean;
  onDone?: () => void;
}) {
  const editing = Boolean(event);
  const firstFilm: FilmHit | null = event ? (event.filmId ? { id: event.filmId, title: event.title, year: null, poster: event.poster } : null) : (initialFilm ?? null);
  const [open, setOpen] = useState(Boolean(startOpen || initialFilm || event));
  const [film, setFilm] = useState<FilmHit | null>(firstFilm);
  const [title, setTitle] = useState(event?.title ?? initialFilm?.title ?? "");
  const [hits, setHits] = useState<FilmHit[]>([]);
  const [date, setDate] = useState(event?.startsAt.slice(0, 10) ?? defaultDate);
  const [time, setTime] = useState(event?.startsAt.slice(11, 16) ?? "20:30");
  const [place, setPlace] = useState(event?.place ?? "");
  const [withWhom, setWithWhom] = useState(event?.withWhom ?? "");
  const [note, setNote] = useState(event?.note ?? "");
  const [link, setLink] = useState(event?.link ?? "");
  const [guests, setGuests] = useState<number[]>(event?.guests.map((g) => g.id) ?? []);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  // Un invité peut changer la date ou le lieu, mais pas la liste des invités
  const canInvite = !event || event.mine;

  // Suggestions de films pendant la frappe
  useEffect(() => {
    if (film || title.trim().length < 2) return setHits([]);
    const t = setTimeout(() => startTransition(async () => setHits(await searchMyFilmsAction(title))), 250);
    return () => clearTimeout(t);
  }, [title, film]);

  const reset = () => {
    setFilm(initialFilm ?? null);
    setTitle(initialFilm?.title ?? "");
    setPlace("");
    setWithWhom("");
    setNote("");
    setLink("");
    setGuests([]);
    setError(null);
  };

  const close = () => {
    if (!startOpen) setOpen(false);
    onDone?.();
  };

  const submit = () =>
    startTransition(async () => {
      try {
        await saveEventAction({
          id: event?.id,
          filmId: film?.id ?? null,
          title: film?.title ?? title,
          startsAt: `${date}T${time}`,
          place,
          withWhom,
          note,
          link,
          guestIds: canInvite ? guests : undefined,
        });
        if (!editing) reset();
        close();
      } catch (e) {
        setError((e as Error).message);
      }
    });

  if (!open) {
    return (
      <div>
        <p className="mb-5 text-[14.5px] text-[var(--text-2)]">Un film, une date, un lieu : la séance s&apos;ajoute au programme et à l&apos;agenda des invités.</p>
        <button onClick={() => setOpen(true)} className="btn btn-primary w-full">
          Nouvelle séance
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!startOpen && (
        <div className="flex items-center justify-between">
          <p className="text-[15px]">{editing ? "Modifier la séance" : "Nouvelle séance"}</p>
          <button onClick={close} className="text-sm text-muted hover:text-foreground">
            Annuler
          </button>
        </div>
      )}

      <div className="relative">
        {film ? (
          <div className="flex items-center gap-3 rounded-xl bg-surface-2 p-2">
            {posterUrl(film.poster) && <img src={posterUrl(film.poster)!} alt="" className="h-14 rounded" />}
            <span className="flex-1">
              {film.title} {film.year && <span className="text-muted">{film.year}</span>}
            </span>
            <button
              type="button"
              onClick={() => {
                setFilm(null);
                setTitle("");
              }}
              className="px-2 text-muted"
              aria-label="Choisir un autre film"
            >
              ✕
            </button>
          </div>
        ) : (
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Quel film ? (ou le nom d'un événement)" className="field w-full" autoFocus={!editing} aria-label="Film ou événement" />
        )}
        {hits.length > 0 && !film && (
          <div className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden card rounded-xl shadow-2xl">
            {hits.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => {
                  setFilm(h);
                  setHits([]);
                }}
                className="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-surface-2"
              >
                {posterUrl(h.poster) && <img src={posterUrl(h.poster)!} alt="" className="h-10 rounded-sm" />}
                <span>
                  {h.title} <span className="text-muted">{h.year}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="field" aria-label="Jour" />
        <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="field" aria-label="Heure" />
      </div>
      <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="Où ? (Le Champo, MK2 Bibliothèque, à la maison…)" className="field w-full" list="places" aria-label="Lieu" />
      <datalist id="places">
        {PLACES.map((p) => (
          <option key={p} value={p} />
        ))}
      </datalist>
      {canInvite && members.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-muted">Inviter des membres (la séance s&apos;ajoute à leur agenda)</p>
          <div className="flex flex-wrap gap-2">
            {members.map((m) => {
              const on = guests.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGuests(on ? guests.filter((g) => g !== m.id) : [...guests, m.id])}
                  className={`rounded-full border px-3 py-1.5 text-sm ${on ? "border-accent bg-accent text-on-accent" : "border-border"}`}
                >
                  @{m.name}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <input value={withWhom} onChange={(e) => setWithWhom(e.target.value)} placeholder="Avec qui d'autre ?" className="field w-full" aria-label="Avec qui" />
      <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (version restaurée, rencontre…)" className="field w-full" aria-label="Note" />
      <input value={link} onChange={(e) => setLink(e.target.value)} type="url" inputMode="url" placeholder="Lien (réservation, page de la séance…)" className="field w-full" aria-label="Lien" />
      {error && <p className="text-sm text-heart">{error}</p>}
      <button onClick={submit} disabled={pending || (!film && !title.trim())} className="btn btn-primary h-12 w-full disabled:opacity-40">
        {pending ? "Un instant…" : editing ? "Enregistrer les changements" : "Ajouter à l'agenda"}
      </button>
    </div>
  );
}
