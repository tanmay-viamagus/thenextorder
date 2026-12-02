"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { FILM_DURATION, FILM_POSTER, FILM_SRC, filmScenes, sceneAtTime } from "@/content/film";
import { cta } from "@/content/story";

/** The film's timing: one segment per part, a playhead, the timecode. */
function FilmBar({ t, label }: { t: number; label: string }) {
  return (
    <div className="fbar">
      <p className="fbar__tc">
        <b>00:{String(Math.floor(t)).padStart(2, "0")}</b>
        <span>/ 00:{FILM_DURATION}</span>
        <em>{label}</em>
      </p>
      <div className="fbar__track">
        {filmScenes.map((s) => (
          <span
            key={s.id}
            className={`fbar__s${t >= s.start && t < s.end ? " is-on" : ""}${t >= s.end ? " is-done" : ""}`}
            style={{ flexGrow: s.end - s.start }}
          />
        ))}
        <span className="fbar__ph" style={{ left: `${Math.min(100, (t / FILM_DURATION) * 100)}%` }} />
      </div>
    </div>
  );
}

/** the controls' line icons — decorative; each button's label names it */
function CtlIcon({ name }: { name: "play" | "pause" | "sound" | "mute" | "replay" | "close" | "go" }) {
  const d = {
    play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" />,
    pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
    sound: <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />,
    mute: <path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 9.5l5 5M21 9.5l-5 5" />,
    replay: <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3M4.5 4.5v4h4" />,
    close: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
    go: <path d="M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5" />,
  }[name];
  return (
    <svg className="fp__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {d}
    </svg>
  );
}

/**
 * The film, as a video with its soundtrack. Opened from a "Play the film" button it starts at once with the sound
 * on (the tap allows it); where a browser still refuses sound (e.g. /film opened directly) it plays muted and the
 * Sound button turns it on. It plays once and holds on its last frame with the invitation; /film?loop=1 loops it
 * silently for a screen. Reduced motion: it opens paused on the first frame.
 */
export function FilmPlayer({
  mode = "page",
  onClose,
  onStarted,
}: {
  mode?: "page" | "overlay";
  onClose?: () => void;
  /** once the film has started (or failed to start with sound and started muted) */
  onStarted?: () => void;
}) {
  const video = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [idle, setIdle] = useState(false);
  const [t, setT] = useState(0);
  const [ended, setEnded] = useState(false);
  const started = useRef(onStarted);

  // start: with sound if the browser allows it, else muted
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const q = new URLSearchParams(window.location.search);
    const looping = q.get("loop") === "1";
    v.loop = looping;
    v.muted = looping;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && !looping) return;
    v.play()
      .catch(() => {
        v.muted = true;
        return v.play().catch(() => {});
      })
      .finally(() => started.current?.());
  }, []);

  const togglePlay = useCallback(() => {
    const v = video.current;
    if (!v) return;
    if (v.paused || v.ended) void v.play().catch(() => {});
    else v.pause();
  }, []);

  const toggleSound = useCallback(() => {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    if (v.paused && !v.ended) void v.play().catch(() => {});
  }, []);

  const restart = useCallback(() => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    setEnded(false);
    void v.play().catch(() => {});
  }, []);

  // controls fade when the pointer rests; keys: Space plays/pauses, M sound, Escape closes
  useEffect(() => {
    let timer = window.setTimeout(() => setIdle(true), 2200);
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), 2200);
    };
    const onKey = (e: KeyboardEvent) => {
      wake();
      if (e.code === "Space" && !(e.target instanceof HTMLButtonElement) && !(e.target instanceof HTMLAnchorElement)) {
        e.preventDefault();
        togglePlay();
      } else if (e.key === "m" || e.key === "M") toggleSound();
      else if (e.key === "Escape" && onClose) onClose();
    };
    window.addEventListener("pointermove", wake);
    window.addEventListener("pointerdown", wake);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", onKey);
    };
  }, [toggleSound, togglePlay, onClose]);

  // the invitation: over the site it closes the film and goes to the form; on /film it opens /register
  const requestHref = mode === "overlay" ? "#request" : "/register#request";
  const request = (e: MouseEvent<HTMLAnchorElement>) => {
    if (mode !== "overlay") return;
    e.preventDefault();
    onClose?.();
    requestAnimationFrame(() => document.getElementById("request")?.scrollIntoView({ block: "start" }));
  };

  return (
    <div className={`fp fp--${mode}${idle && !ended ? " is-idle" : ""}${playing ? "" : " is-paused"}`}>
      <video
        ref={video}
        className="fp__video"
        src={FILM_SRC}
        poster={FILM_POSTER}
        playsInline
        preload="auto"
        onClick={togglePlay}
        onPlay={() => {
          setPlaying(true);
          setEnded(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setEnded(true);
        }}
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onVolumeChange={(e) => setSound(!e.currentTarget.muted)}
        aria-hidden="true"
      />

      <div className="fp__hud" aria-hidden="true">
        <FilmBar t={t} label={sceneAtTime(t).label} />
      </div>

      <div className="fp__controls">
        <button type="button" onClick={ended ? restart : togglePlay} aria-pressed={!playing}>
          <CtlIcon name={playing ? "pause" : "play"} />
          <span className="fp__lab">{playing ? "Pause" : "Play"}</span>
        </button>
        <button type="button" onClick={toggleSound} aria-pressed={sound}>
          <CtlIcon name={sound ? "sound" : "mute"} />
          <span className="fp__lab">{sound ? "Sound on" : "Sound off"}</span>
        </button>
        <button type="button" onClick={restart}>
          <CtlIcon name="replay" />
          <span className="fp__lab">Replay</span>
        </button>
        {ended ? (
          <Link href={requestHref} onClick={request} className="fp__req">
            <span className="fp__lab">{cta.primary}</span>
            <CtlIcon name="go" />
          </Link>
        ) : null}
        {mode === "overlay" ? (
          <button type="button" onClick={onClose} className="fp__close" autoFocus>
            <span className="fp__lab">Close</span>
            <CtlIcon name="close" />
          </button>
        ) : (
          <Link href="/" className="fp__close">
            <span className="fp__lab">Back to the site</span>
            <CtlIcon name="close" />
          </Link>
        )}
      </div>
      <p className="sr-only">
        A 24-second film with music. THE NEXT ORDER. Your centre was built to execute. What will it own next? The
        people on stage: the keynote, Phani Nagarjuna; the technology panel; the hiring panel. Then three pieces, cyan,
        violet and amber, lock together into the Viamagus mark: Operate, Synthia AI. Modernize, Velocity AI. Hire,
        Viamagus Select.
      </p>
    </div>
  );
}
