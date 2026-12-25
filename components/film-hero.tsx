"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { TrackedLink } from "@/components/tracked-link";
import { steps } from "@/content/services";
import { onScrollFrame } from "@/lib/scroll-frame";

type Beat = "open" | "discover" | "design" | "develop" | "launch" | "close";

/** Scroll progress at which each beat's copy takes the stage. Gaps between beats leave the picture alone. */
const BEAT_WINDOWS: readonly { beat: Beat; from: number; to: number }[] = [
  { beat: "open", from: -1, to: 0.085 },
  { beat: "discover", from: 0.125, to: 0.265 },
  { beat: "design", from: 0.3, to: 0.445 },
  { beat: "develop", from: 0.48, to: 0.64 },
  { beat: "launch", from: 0.675, to: 0.81 },
  { beat: "close", from: 0.845, to: 2 },
];

/** Scroll progress mapped to film progress, so each stage lands while its copy is on screen. */
const FILM_MAP: readonly (readonly [number, number])[] = [
  [0, 0.045],
  [0.1, 0.075],
  [0.265, 0.21],
  [0.445, 0.38],
  [0.64, 0.61],
  [0.81, 0.8],
  [0.94, 0.985],
  [1, 1],
];

const INTRO_MS = 2400;
const FILM = {
  tall: "/film/skyline-tall-720.mp4",
  wide: "/film/skyline-wide-1080.mp4",
  wideSmall: "/film/skyline-wide-720.mp4",
} as const;

const STAGES = [
  { beat: "discover", still: "discover", line: "It starts with one block." },
  { beat: "design", still: "design", line: "Then the whole plan, in outline." },
  { beat: "develop", still: "develop", line: "Built up, piece by piece." },
  { beat: "launch", still: "launch", line: "Then the lights come on." },
] as const;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function filmProgress(scroll: number) {
  for (let i = 1; i < FILM_MAP.length; i++) {
    const [p0, t0] = FILM_MAP[i - 1];
    const [p1, t1] = FILM_MAP[i];
    if (scroll <= p1) return t0 + ((scroll - p0) / (p1 - p0)) * (t1 - t0);
  }
  return 1;
}

function wantsLightData() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;
  return Boolean(connection?.saveData || connection?.effectiveType?.includes("2g"));
}

function Still({ name, eager = false }: { name: string; eager?: boolean }) {
  return (
    <picture className="film-still">
      <source media="(max-aspect-ratio: 4/5)" srcSet={`/film/still-${name}-tall.webp`} width={720} height={1280} />
      <img
        src={`/film/still-${name}-wide.webp`}
        width={1600}
        height={900}
        alt=""
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
    </picture>
  );
}

/**
 * Opening film. Scrolling plays a rendered skyline that builds itself, in step with the four delivery stages.
 * Without JavaScript or with reduced motion, the same beats read as a plain sequence of stills.
 */
export function FilmHero() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    if (!track || !stage || !video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let scroll = 0;
    let current = 0;
    let lastFrame = 0;
    let introStart = 0;
    let frame = 0;
    let ready = false;
    let objectUrl = "";
    let request: AbortController | null = null;

    const tick = (now: number) => {
      frame = 0;
      const delta = Math.min(0.05, (now - lastFrame) / 1000 || 0.016);
      lastFrame = now;

      const intro = ready ? clamp01((now - introStart) / INTRO_MS) : 0;
      const target = filmProgress(scroll) * (scroll > 0.02 ? 1 : 1 - Math.pow(1 - intro, 3));
      current += (target - current) * (1 - Math.exp(-delta * 9));
      if (Math.abs(target - current) < 0.0004) current = target;

      if (ready && !video.seeking) {
        const time = current * (video.duration - 0.03);
        if (Math.abs(video.currentTime - time) > 0.018) video.currentTime = time;
      }
      if (ready && (current !== target || intro < 1)) wake();
    };

    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const measure = () => {
      const rect = track.getBoundingClientRect();
      const travel = rect.height - stage.offsetHeight;
      const raw = travel > 0 ? -rect.top / travel : 0;
      scroll = clamp01(raw);
      stage.style.setProperty("--film", filmProgress(scroll).toFixed(4));
      stage.style.setProperty("--end", clamp01((scroll - 0.86) / 0.14).toFixed(4));
      stage.dataset.beat = BEAT_WINDOWS.find(({ from, to }) => scroll >= from && scroll <= to)?.beat ?? "none";
      stage.dataset.still = BEAT_WINDOWS.findLast(({ from }) => scroll >= from)?.beat ?? "open";
      if (raw > -0.2 && raw < 1.2) wake();
    };

    const portrait = window.matchMedia("(max-aspect-ratio: 4/5)");

    const load = async () => {
      if (wantsLightData()) return;
      request?.abort();
      request = new AbortController();
      const large = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1500;
      const source = portrait.matches ? FILM.tall : large ? FILM.wide : FILM.wideSmall;
      try {
        // Fetched whole: scrubbing seeks constantly, and a local blob never waits on the network.
        const response = await fetch(source, { signal: request.signal, priority: "low" });
        if (!response.ok) return;
        const blob = await response.blob();
        if (objectUrl) URL.revokeObjectURL(objectUrl);
        objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;
        video.load();
      } catch {
        // The stills already carry the sequence, so a failed download needs no message.
      }
    };

    const onLoaded = () => {
      // iOS paints a seeked frame only after the element has played once.
      video
        .play()
        .then(() => video.pause())
        .catch(() => {})
        .finally(() => {
          if (!ready) introStart = performance.now();
          ready = true;
          stage.dataset.film = "ready";
          wake();
        });
    };

    const onSourceChange = () => void load();

    video.addEventListener("loadeddata", onLoaded);
    video.addEventListener("seeked", wake);
    portrait.addEventListener("change", onSourceChange);
    const stopScroll = onScrollFrame(measure);
    const loadTimer = window.setTimeout(load, 120);

    return () => {
      window.clearTimeout(loadTimer);
      cancelAnimationFrame(frame);
      stopScroll();
      request?.abort();
      video.removeEventListener("loadeddata", onLoaded);
      video.removeEventListener("seeked", wake);
      portrait.removeEventListener("change", onSourceChange);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <section ref={trackRef} className="film" id="home">
      <span className="film-anchor" id="process" />
      <div ref={stageRef} className="film-stage" data-beat="open" data-still="open">
        <video ref={videoRef} className="film-video" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        <div className="film-shade" aria-hidden="true" />

        <div className="film-beat is-open">
          <Still name="open" eager />
          <div className="film-copy">
            <h1 className="film-kicker">Software, mobile app &amp; website development in Dubai, UAE</h1>
            <p className="film-headline">
              <span className="film-line"><span>We build the</span></span>{" "}
              <span className="film-line"><span>software your</span></span>{" "}
              <span className="film-line"><span>company runs on.</span></span>
            </p>
            <p className="film-lede">
              Duotek designs and builds customer portals, booking systems, mobile apps and websites for businesses in
              Dubai and across the UAE.
            </p>
            <div className="film-actions">
              <TrackedLink className="btn btn-primary" href="#enquiry" event="start_project_click" location="hero">
                <span>Start a project</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </TrackedLink>
              <a className="btn btn-ghost" href="#work">
                See our work
              </a>
            </div>
          </div>
        </div>

        <h2 className="sr-only">Our software development process</h2>
        <ol className="film-stages">
          {STAGES.map(({ beat, still, line }, index) => {
            const [, title, description] = steps[index];
            return (
              <li key={beat} className={`film-beat is-${beat}`}>
                <Still name={still} />
                <div className="film-copy">
                  <h3 className="film-step">
                    <span aria-hidden="true">{index + 1}</span>
                    {title}
                  </h3>
                  <p className="film-line-lg">{line}</p>
                  <p className="film-lede">{description}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="film-beat is-close">
          <Still name="close" />
          <div className="film-copy">
            <p className="film-closing">Build different.</p>
            <p className="film-lede">From first idea to launch and support, with our Dubai team.</p>
          </div>
        </div>

        <div className="film-rail" aria-hidden="true">
          <span className="film-cue">
            Scroll to build it <ArrowDown size={15} />
          </span>
          <ol>
            {steps.map(([, title]) => (
              <li key={title}>{title.split(" ")[0]}</li>
            ))}
          </ol>
        </div>
        <div className="film-end" aria-hidden="true" />
      </div>
    </section>
  );
}
