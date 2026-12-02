/**
 * The film: a 24-second cut of the event's own doors film (Q1, the LED cue), for the site. 1920 × 800 (the venue
 * LED's 2.4 : 1), cut on a 120 BPM grid so the soundtrack's hits land on the cuts, and it ends on the three
 * practices in their order: Operate (Synthia AI) · Modernize (Velocity AI) · Hire (Viamagus Select).
 * The source rolls a leftover "Build." past before the words settle; this cut skips it (the words fade in together).
 */
export type FilmSceneId = "title" | "question" | "stage" | "practices";

export type FilmScene = { id: FilmSceneId; start: number; end: number; label: string };

export const FILM_DURATION = 24;

export const FILM_SRC = "/film/the-next-order.mp4";
export const FILM_POSTER = "/film/the-next-order-poster.jpg";

export const filmScenes: FilmScene[] = [
  { id: "title", start: 0, end: 4, label: "The NEXT Order" },
  { id: "question", start: 4, end: 10, label: "The question" },
  { id: "stage", start: 10, end: 16, label: "On stage" },
  { id: "practices", start: 16, end: 24, label: "Operate · Modernize · Hire" },
];

export const sceneAtTime = (t: number) =>
  filmScenes.find((s) => t >= s.start && t < s.end) ?? filmScenes[filmScenes.length - 1];
