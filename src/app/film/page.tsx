import type { Metadata } from "next";
import { FilmPlayer } from "@/components/film/FilmPlayer";

export const metadata: Metadata = {
  title: "The Film | The NEXT Order | Viamagus",
  description: "The NEXT Order in 24 seconds: the question, the people on stage, and Viamagus’s three practices — Operate, Modernize, Hire.",
};

export default function FilmPage() {
  return (
    <main className="film-page">
      <h1 className="sr-only">The NEXT Order — the film</h1>
      <FilmPlayer mode="page" />
    </main>
  );
}
