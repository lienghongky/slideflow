import { useEffect, useState } from "react";
import {
  achievements,
  challenges,
  department,
  outstanding,
  position,
  recommendations,
  reportTitle,
  responsibilities,
  slides,
  workPlan,
} from "./report";

const pageNumber = (number: number) => String(number).padStart(2, "0");

function Brand() {
  return (
    <div className="brand" aria-label="SUNCOM">
      <svg viewBox="0 0 42 42" aria-hidden="true">
        <path d="M31.6 10.5a14.8 14.8 0 1 0 0 21M27.8 15.2a8.5 8.5 0 1 0 0 11.8M33 14v14" />
      </svg>
      <span>SUNCOM</span>
    </div>
  );
}

function Cover() {
  return (
    <div className="cover">
      <div className="cover-rule" />
      <div className="cover-copy">
        <span className="eyebrow">2026 · Annual Individual Report</span>
        <h1>{reportTitle}</h1>
        <p>
          {department} <i /> {position}
        </p>
      </div>
      <Brand />
    </div>
  );
}

function BasicInformation() {
  return (
    <div className="basic-content">
      <div className="identity-grid">
        <div>
          <span>Name</span>
          <strong>[Your Name]</strong>
        </div>
        <div>
          <span>Position</span>
          <strong>{position}</strong>
        </div>
        <div>
          <span>Department</span>
          <strong>{department}</strong>
        </div>
        <div>
          <span>Date of Joining</span>
          <strong>[Date]</strong>
        </div>
      </div>
      <section className="responsibilities">
        <h2>Responsibilities</h2>
        <ul>
          {responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Achievements() {
  return (
    <table className="report-table achievements-table">
      <colgroup>
        <col className="category-col" />
        <col className="task-col" />
        <col />
      </colgroup>
      <thead>
        <tr>
          <th>Category</th>
          <th>Task Name</th>
          <th>Results</th>
        </tr>
      </thead>
      <tbody>
        {achievements.map((row) => (
          <tr key={row.task}>
            <td>
              <span className="category-tag">{row.category}</span>
            </td>
            <td>
              <strong>{row.task}</strong>
            </td>
            <td>{row.result}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Challenges() {
  return (
    <section className="single-table-section">
      <h2>1) Key Issues and Solutions</h2>
      <table className="report-table paired-table">
        <thead>
          <tr>
            <th>Issues / Challenges</th>
            <th>Improvement Efforts and Solutions</th>
          </tr>
        </thead>
        <tbody>
          {challenges.map((row) => (
            <tr key={row.issue}>
              <td>{row.issue}</td>
              <td>{row.response}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function Outstanding() {
  return (
    <section className="single-table-section">
      <h2>2) Outstanding Items and Improvement Plans</h2>
      <table className="report-table paired-table">
        <thead>
          <tr>
            <th>Outstanding Items</th>
            <th>Future Improvement Measures</th>
          </tr>
        </thead>
        <tbody>
          {outstanding.map((row) => (
            <tr key={row.item}>
              <td>{row.item}</td>
              <td>{row.action}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function WorkPlan() {
  return (
    <table className="report-table plan-table">
      <colgroup>
        <col className="category-col" />
        <col className="task-col" />
        <col />
      </colgroup>
      <thead>
        <tr>
          <th>Category</th>
          <th>Key Activities</th>
          <th>Implementation Plans and Goals</th>
        </tr>
      </thead>
      <tbody>
        {workPlan.map((row) => (
          <tr key={row.activity}>
            <td>
              <span className="category-tag">{row.category}</span>
            </td>
            <td>
              <strong>{row.activity}</strong>
            </td>
            <td>{row.plan}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Recommendations() {
  return (
    <div className="recommendations-content">
      <h2>Recommendations to Management and Requests for Cooperation</h2>
      <div className="recommendations-grid">
        {recommendations.map((item, index) => (
          <section key={item.title}>
            <span className="recommendation-number">{pageNumber(index + 1)}</span>
            <h3>{item.title}</h3>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="long-term">
        <strong>Long-Term Direction</strong>
        <p>
          Contribute beyond individual software implementation toward technical ownership, scalable
          product development and the company's broader technology strategy.
        </p>
      </div>
    </div>
  );
}

const pages = [
  Cover,
  BasicInformation,
  Achievements,
  Challenges,
  Outstanding,
  WorkPlan,
  Recommendations,
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const Page = pages[index];

  function go(next: number) {
    setIndex(Math.max(0, Math.min(slides.length - 1, next)));
    setMenuOpen(false);
  }

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable || event.target.closest("button"))
      )
        return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) {
        event.preventDefault();
        setIndex((value) => Math.min(slides.length - 1, value + 1));
      }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        setIndex((value) => Math.max(0, value - 1));
      }
      if (event.key === "Home") setIndex(0);
      if (event.key === "End") setIndex(slides.length - 1);
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    window.addEventListener("keydown", handleKey);
    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("fullscreenchange", handleFullscreen);
    };
  }, []);

  async function toggleFullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.querySelector(".presentation")?.requestFullscreen();
  }

  return (
    <main className="presentation">
      <article
        className="slide"
        key={index}
        data-slide={index + 1}
        aria-label={`Slide ${index + 1} of ${slides.length}`}
      >
        {index === 0 ? (
          <Page />
        ) : (
          <>
            <header className="page-header">
              <div>
                <span className="section-number">{slides[index].split(".")[0]}.</span>
                <h1>{slides[index].split(". ").slice(1).join(". ")}</h1>
              </div>
              <span className="report-label">{reportTitle}</span>
            </header>
            <div className="page-rule" />
            <div className="page-body">
              <Page />
            </div>
            <footer>
              <span>
                {department} · {position}
              </span>
              <Brand />
              <span className="footer-page">
                {pageNumber(index + 1)} / {pageNumber(slides.length)}
              </span>
            </footer>
          </>
        )}
      </article>
      <nav className="controls" aria-label="Slide controls">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous slide"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-label="Slide index"
        >
          {pageNumber(index + 1)} / {pageNumber(slides.length)}
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index === slides.length - 1}
          aria-label="Next slide"
        >
          →
        </button>
        {document.fullscreenEnabled && (
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            {fullscreen ? "⤡" : "⤢"}
          </button>
        )}
      </nav>
      {menuOpen && (
        <nav className="slide-menu" aria-label="Slide index">
          {slides.map((label, page) => (
            <button
              type="button"
              key={label}
              aria-current={index === page ? "page" : undefined}
              onClick={() => go(page)}
            >
              <span>{pageNumber(page + 1)}</span>
              {label}
            </button>
          ))}
        </nav>
      )}
    </main>
  );
}
