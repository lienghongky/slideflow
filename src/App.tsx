import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { Brand, Icon } from "./DeckArt";
import ReportScene from "./ReportScene";
import SharedWorld from "./SharedWorld";
import { slides } from "./report";

const lastSlide = slides.length - 1;
const pad = (value: number) => String(value).padStart(2, "0");

type Frame = {
  index: number;
  run: number;
  transition: number;
  lead: number;
  assemble: boolean;
  departing?: { index: number; run: number };
};

export default function App() {
  const [frame, setFrame] = useState<Frame>({ index: 0, run: 0, transition: 0, lead: 0, assemble: false });
  const [menu, setMenu] = useState(false);
  const [editing, setEditing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const deck = useRef<HTMLElement>(null);
  const indexButton = useRef<HTMLButtonElement>(null);
  const menuItem = useRef<HTMLButtonElement>(null);
  const { index, run, transition, lead } = frame;
  const slide = slides[index];
  const cover = index === 0 || index === lastSlide;

  function advance(to: number, withAutoplay = false) {
    setFrame((previous) => {
      const next = Math.max(0, Math.min(lastSlide, to));
      if (next === previous.index) return previous;
      const distance = Math.abs(next - previous.index);
      const duration = distance === 1 ? slides[Math.min(next, previous.index)].transition : 850;
      return {
        index: next,
        run: previous.run + 1,
        transition: duration,
        lead: withAutoplay ? duration : Math.round(duration * 0.45),
        assemble: next !== 0 && (previous.assemble || (previous.index === 0 && next === 1)),
        departing: { index: previous.index, run: previous.run },
      };
    });
  }

  function navigate(to: number) {
    if (to !== index && to >= 0 && to <= lastSlide) {
      setPlaying(false);
      advance(to);
    }
  }

  function togglePlaying() {
    if (playing) {
      setPlaying(false);
    } else {
      setFrame((previous) => ({
        index: previous.index === lastSlide ? 0 : previous.index,
        run: previous.run + 1,
        transition: 0,
        lead: 0,
        assemble: previous.index !== lastSlide && previous.assemble,
      }));
      setPlaying(true);
    }
  }

  function closeMenu() {
    setMenu(false);
    indexButton.current?.focus();
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await deck.current?.requestFullscreen();
    } catch {
      // The preview host can change its fullscreen permissions while the deck is open.
    }
  }

  useEffect(() => {
    if (!playing) return;
    const timeout = window.setTimeout(() => {
      if (index === lastSlide) setPlaying(false);
      else advance(index + 1, true);
    }, slide.hold + lead);
    return () => window.clearTimeout(timeout);
  }, [index, lead, playing, run, slide.hold]);

  useEffect(() => {
    if (menu) menuItem.current?.focus();
  }, [menu]);

  useEffect(() => {
    const handleFullscreen = () => setFullscreen(document.fullscreenElement === deck.current);
    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => document.removeEventListener("fullscreenchange", handleFullscreen);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const key = event.key.toLowerCase();

      if (key === "escape" && (editing || menu)) {
        event.preventDefault();
        if (menu) closeMenu();
        else setEditing(false);
        return;
      }

      if (key === " " && event.target instanceof HTMLButtonElement) return;
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return;

      if (key === "e") {
        event.preventDefault();
        setPlaying(false);
        setEditing((value) => !value);
        return;
      }
      if (menu || editing) return;

      const destinations: Record<string, number> = {
        arrowright: index + 1,
        arrowdown: index + 1,
        pagedown: index + 1,
        " ": index + 1,
        arrowleft: index - 1,
        arrowup: index - 1,
        pageup: index - 1,
        home: 0,
        end: lastSlide,
      };
      const destination = destinations[key];
      if (typeof destination === "number") {
        event.preventDefault();
        if (destination !== index && destination >= 0 && destination <= lastSlide) {
          setPlaying(false);
          advance(destination);
        }
      } else if (key === "m") {
        setMenu(true);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, editing, menu]);

  return (
    <main className="deck" ref={deck}>
      <div className="ambient" aria-hidden="true" />
      <section
        className="slide"
        data-slide={index + 1}
        data-scene={slide.id}
        data-world-slide={slide.id === "em" ? undefined : index === 0 ? 1 : index}
        data-motion={run ? "cinematic" : "still"}
        data-editing={editing || undefined}
        aria-roledescription="slide"
        aria-label={`${index + 1} of ${slides.length}`}
        style={{ "--transition": `${transition}ms`, "--lead": `${lead}ms` } as CSSProperties}
      >
        <div className="grid-overlay" aria-hidden="true" />
        <SharedWorld index={index} scene={slide.id} duration={transition} run={run} assemble={frame.assemble} />
        {!cover && (
          <div className="slide-header">
            <Brand />
            <div>
              <span>{pad(index + 1)}</span>
              <p>{slide.section}</p>
            </div>
            <b>2026 R&amp;D / Year-End Work Report</b>
          </div>
        )}
        <ReportScene index={index} editing={editing} key={run} />
        {frame.departing && (
          <ReportScene index={frame.departing.index} editing={false} departing key={frame.departing.run} />
        )}
        {!cover && (
          <footer className="slide-footer">
            <span>SUNCOM / R&amp;D Department</span>
            <div className="progress" aria-hidden="true">
              <i style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
            </div>
            <span>
              {pad(index + 1)} / {slides.length}
            </span>
          </footer>
        )}
      </section>

      <nav className="controls" aria-label="Presentation controls">
        <button
          type="button"
          onClick={togglePlaying}
          disabled={editing}
          aria-label={playing ? "Pause autoplay" : "Play presentation"}
          title={playing ? "Pause autoplay" : "Play presentation"}
        >
          <Icon name={playing ? "pause" : "play"} />
        </button>
        <button
          type="button"
          onClick={() => navigate(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
          title="Previous slide"
        >
          <Icon name="left" />
        </button>
        <button
          type="button"
          className="slide-counter"
          aria-label={`Slide index, slide ${index + 1} of ${slides.length}`}
          aria-expanded={menu}
          aria-controls="slide-index"
          ref={indexButton}
          onClick={() => (menu ? closeMenu() : setMenu(true))}
        >
          {pad(index + 1)} / {slides.length}
        </button>
        <button
          type="button"
          onClick={() => navigate(index + 1)}
          disabled={index === lastSlide}
          aria-label="Next slide"
          title="Next slide"
        >
          <Icon name="right" />
        </button>
        <button
          type="button"
          className="edit-button"
          aria-pressed={editing}
          onClick={() => {
            setPlaying(false);
            setEditing((value) => !value);
          }}
          title="Edit slide text"
        >
          Edit
        </button>
        {document.fullscreenEnabled && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
            title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            <Icon name={fullscreen ? "minimize" : "fullscreen"} />
          </button>
        )}
      </nav>

      {menu && (
        <nav className="slide-menu" id="slide-index" aria-label="Slide index">
          <header>
            <b>Slide index</b>
            <button type="button" aria-label="Close slide index" onClick={closeMenu}>
              <Icon name="close" />
            </button>
          </header>
          {slides.map((item, i) => (
            <button
              type="button"
              key={item.title}
              aria-current={i === index ? "page" : undefined}
              ref={i === index ? menuItem : undefined}
              onClick={() => {
                navigate(i);
                closeMenu();
              }}
            >
              <span>{pad(i + 1)}</span>
              <b>{item.title}</b>
            </button>
          ))}
        </nav>
      )}
      {editing && (
        <div className="edit-hint" role="status">
          Edit slide text · Press Esc to exit
        </div>
      )}
      <span className="sr-only" role="status">
        {pad(index + 1)} of {slides.length}. {slide.title}
      </span>
    </main>
  );
}
