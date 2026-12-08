import { Brand, cue, Icon, WorldMap } from "./DeckArt";
import {
  achievements,
  closingMilestones,
  companyVision,
  contributions,
  development,
  fleetDeployment,
  improvements,
  initialWork,
  longTerm,
  personalGoals,
  products,
  responsibilities,
  role,
  slides,
  softwareBenefits,
  stretchGoals,
  validation,
  vesselTesting,
} from "./report";

const number = (index: number) => String(index + 1).padStart(2, "0");

function StepList({
  items,
  start,
  interval = 145,
}: {
  items: readonly string[];
  start: number;
  interval?: number;
}) {
  return (
    <ul className="step-list">
      {items.map((item, i) => (
        <li key={item} className="reveal" style={cue(start + i * interval)}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Opening() {
  return (
    <div className="opening-visual">
      <div className="opening-copy reveal" style={cue(4400, 600)}>
        <p>Annual Achievements &amp; 2027 Objectives</p>
        <span className="technical">{role}</span>
      </div>
      <h1 className="opening-title reveal" style={cue(3800, 600)}>
        <span className="sr-only">2026 </span>Year-End Performance Report
      </h1>
      <div className="opening-brand reveal" style={cue(5000, 600)}>
        <Brand />
      </div>
    </div>
  );
}

function Responsibilities() {
  const symbols = ["software", "research", "network"] as const;
  return (
    <div className="responsibility-scene">
      <div className="role-identity zoom-in" style={cue(700, 800)}>
        <div className="identity-emblem">
          <Icon name="people" />
        </div>
        <div>
          <span className="technical">Technical ownership</span>
          <h2>{role}</h2>
        </div>
      </div>
      <div className="responsibility-columns">
        {responsibilities.map(([title, body], i) => (
          <article className="reveal" key={title} style={cue(2250 + i * 260)}>
            <span className="diagram-icon">
              <Icon name={symbols[i]} />
            </span>
            <span className="technical">{number(i)}</span>
            <h3>{title}</h3>
            <p className="reveal" style={cue(4000 + i * 145)}>
              {body}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

function Project() {
  const symbols = ["camera", "radar", "data"] as const;
  return (
    <div className="ecosystem-scene">
      <div className="onboard-tag integration-tag reveal" style={cue(1600)}>
        <Icon name="camera" />
        <span className="technical">EMR onboard</span>
      </div>
      <div className="product-modules">
        {products.map(([name, label, body], i) => (
          <article
            key={name}
            className="product-module zoom-in"
            style={cue([1600, 3000, 4400][i], 700)}
          >
            <span className="diagram-icon">
              <Icon name={symbols[i]} />
            </span>
            <div>
              <h2>{name}</h2>
              <span className="technical">{label}</span>
              <p className="reveal" style={cue(5950 + i * 90)}>
                {body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function DevelopmentJourney() {
  const symbols = ["software", "radar", "document"] as const;
  return (
    <ol className="development-timeline">
      {development.map(([title, date, description], i) => (
        <li className="milestone" key={title}>
          <div className="milestone-image zoom-in" style={cue(800 + i * 715, 650)}>
            <Icon name={symbols[i]} />
          </div>
          <div className="milestone-copy reveal" style={cue(3000 + i * 235)}>
            <span className="technical">Phase {number(i)}</span>
            <h2>{title}</h2>
            <p className="milestone-date">{date}</p>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function InitialDevelopment() {
  const modules = [
    ["software", "Core software"],
    ["camera", "Camera integration"],
    ["radar", "System interface"],
  ] as const;
  return (
    <div className="development-scene">
      <div className="integration-scene">
        {modules.map(([icon, text], i) => (
          <div className="integration-tag reveal" key={text} style={cue(1600 + i * 190)}>
            <Icon name={icon} /> <span className="technical">{text}</span>
          </div>
        ))}
        <span className="demo-tag technical reveal" style={cue(4400)}>
          SAFES demonstration
        </span>
      </div>
      <div className="development-copy">
        <h2 className="technical reveal" style={cue(2450)}>
          Primary development activities
        </h2>
        <StepList items={initialWork} start={2700} interval={390} />
        <p className="objective-note reveal" style={cue(4300)}>
          Develop and demonstrate the new EM system.
        </p>
      </div>
    </div>
  );
}

function Evaluation() {
  return (
    <div className="evaluation-scene">
      <div className="comparison">
        <div className="comparison-panel zoom-in" style={cue(800, 800)}>
          <Icon name="software" />
          <h2>Initial EM system</h2>
        </div>
        <div className="comparison-panel zoom-in" style={cue(1600, 800)}>
          <Icon name="radar" />
          <h2>Evaluation &amp; feedback</h2>
        </div>
        <div className="comparison-panel zoom-in" style={cue(3200, 800)}>
          <Icon name="network" />
          <h2>Improved EM system</h2>
        </div>
      </div>
      <div className="evaluation-tasks">
        {improvements.map(([title, description], i) => (
          <article className="reveal" key={title} style={cue([2000, 2250, 2570, 3300][i])}>
            <span className="technical">{number(i)}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className="objective-note reveal" style={cue(4300)}>
        Translate feedback and evaluation into practical system improvements.
      </p>
    </div>
  );
}

function Certification() {
  return (
    <div className="certification-scene">
      <div className="certification-document zoom-in" style={cue(0, 800)}>
        <div className="certification-heading">
          <div className="diagram-icon">
            <Icon name="document" />
          </div>
          <h2>Certification preparation</h2>
        </div>
        <ol className="certification-steps">
          {validation.map(([title, body], i) => (
            <li key={title} className="reveal" style={cue(800 + i * 700)}>
              <span className="technical">{number(i)}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="certification-target zoom-in" style={cue(4300, 900)}>
        <span className="technical">Target · NET certification</span>
        <strong>
          DEC
          <br />
          2026
        </strong>
        <p>Expected December 2026</p>
      </div>
    </div>
  );
}

function Achievements() {
  return (
    <div className="achievement-scene">
      <div className="achievement-rail">
        <section>
          <div className="achievement-title reveal" style={cue(700, 800)}>
            <span className="diagram-icon">
              <Icon name="software" />
            </span>
            <h2>Individual contributions</h2>
          </div>
          <StepList items={contributions} start={1500} interval={145} />
        </section>
        <section>
          <div className="achievement-title reveal" style={cue(2300, 800)}>
            <span className="diagram-icon">
              <Icon name="people" />
            </span>
            <h2>Team achievements</h2>
          </div>
          <StepList items={achievements} start={3100} interval={160} />
        </section>
      </div>
      <div className="achievement-summary technical reveal" style={cue(4700)}>
        New EM system
      </div>
    </div>
  );
}

function Fleet() {
  return (
    <div className="fleet-scene">
      <div className="fleet-copy">
        <div className="fleet-number zoom-in" style={cue(1600, 800)}>
          <strong aria-label="Approximately 200">~200</strong>
          <span>vessels</span>
        </div>
        <p className="reveal" style={cue(1850)}>
          Deliver the new EM system into production and replace the legacy system across the
          existing fleet.
        </p>
        <div className="fleet-target reveal" style={cue(4000, 800)}>
          <strong>100%</strong>
          <span className="technical">Fleet transition target</span>
        </div>
      </div>
      <div className="fleet-legend technical reveal" style={cue(2400, 800)}>
        <span>
          <i /> Legacy EM
        </span>
        <span>
          <i /> New EM
        </span>
      </div>
    </div>
  );
}

function Roadmap() {
  return (
    <div className="roadmap-scene">
      <div className="roadmap-track" aria-hidden="true">
        <i className="draw-line" style={cue(800)} />
        <i className="draw-line" style={cue(4000)} />
      </div>
      <div className="roadmap-phases">
        <section>
          <div className="phase-heading reveal" style={cue(1600)}>
            <span className="technical">Phase 01 · First 3 months</span>
            <h2>Real-vessel transition testing</h2>
          </div>
          <StepList items={vesselTesting} start={2400} interval={125} />
        </section>
        <section>
          <div className="phase-heading reveal" style={cue(4800)}>
            <span className="technical">Phase 02 · Following 6 months</span>
            <h2>Fleet-wide deployment</h2>
          </div>
          <StepList items={fleetDeployment} start={5500} interval={205} />
        </section>
      </div>
    </div>
  );
}

function Direction() {
  return (
    <div className="direction-scene">
      <section className="international">
        <h2 className="reveal" style={cue(400)}>
          Stretch goals
        </h2>
        <div className="map-container reveal" style={cue(800, 800)}>
          <WorldMap />
        </div>
        <StepList items={stretchGoals} start={1700} interval={235} />
      </section>
      <section className="leadership">
        <h2 className="reveal" style={cue(3200, 800)}>
          Personal goals
        </h2>
        <ol className="leadership-steps">
          {personalGoals.map(([title, body], i) => (
            <li key={title} className="reveal" style={cue(3980 + i * 160)}>
              <i aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Recommendations() {
  return (
    <div className="recommendation-scene">
      <section className="vision">
        <div className="recommendation-heading reveal" style={cue(800, 800)}>
          <span className="technical">01 · Company vision</span>
          <h2>Build a shared understanding</h2>
        </div>
        <div className="vision-network reveal" style={cue(1600, 800)}>
          <span>
            <Icon name="people" /> Teams
          </span>
          <i className="draw-line" style={cue(1700)} />
          <span>
            <Icon name="network" /> Company vision
          </span>
          <i className="draw-line" style={cue(1900)} />
          <span>
            <Icon name="radar" /> Objectives
          </span>
        </div>
        <StepList items={companyVision} start={1950} interval={200} />
      </section>
      <section className="software-model">
        <div className="recommendation-heading reveal" style={cue(2450, 650)}>
          <span className="technical">02 · Business model</span>
          <h2>Explore a software-centric model</h2>
        </div>
        <div className="model-row reveal" style={cue(3200, 800)}>
          <span className="technical">Current</span>
          <div>
            <Icon name="hardware" /> Hardware <b>+</b> <Icon name="software" /> Software <b>→</b>{" "}
            Integrated product
          </div>
        </div>
        <div className="model-row proposed-model reveal" style={cue(4150, 800)}>
          <span className="technical">Proposed</span>
          <div>
            <Icon name="software" /> Software platform <b>→</b> <Icon name="hardware" /> Compatible
            third-party hardware
          </div>
          <p className="reveal" style={cue(4800)}>
            Maintain the integrated product while exploring software-only licensing.
          </p>
        </div>
        <h3 className="technical reveal" style={cue(6240)}>
          Potential benefits
        </h3>
        <ul className="benefits">
          {softwareBenefits.map((text, i) => (
            <li key={text} className="reveal" style={cue(6400 + i * 118)}>
              {text}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Closing() {
  return (
    <div className="closing-visual">
      <div className="closing-copy closing-hide">
        <h1 className="reveal" style={cue(2400, 800)}>
          Long-term direction
        </h1>
        <p className="reveal" style={cue(2550)}>
          Support SUNCOM’s growth in smart-device and hardware-integrated product development.
        </p>
        <StepList items={longTerm} start={2750} interval={140} />
      </div>
      <div className="closing-milestones">
        {closingMilestones.map(([year, statement], i) => (
          <div className="reveal" key={year} style={cue(3200 + i * 800, 800)}>
            <h2>{year}</h2>
            <p>{statement}</p>
          </div>
        ))}
      </div>
      <div className="closing-brand zoom-in" style={cue(7200, 800)}>
        <Brand />
      </div>
    </div>
  );
}

const scenes = [
  Opening,
  Responsibilities,
  Project,
  DevelopmentJourney,
  InitialDevelopment,
  Evaluation,
  Certification,
  Achievements,
  Fleet,
  Roadmap,
  Direction,
  Recommendations,
  Closing,
];
const subtitles: Partial<Record<number, string>> = {
  1: "Primary responsibility",
  2: "Developed for demonstration at the SAFES conference.",
  9: "From real-vessel testing to full deployment.",
};

export default function ReportScene({ index, editing }: { index: number; editing: boolean }) {
  const Scene = scenes[index];
  const showTitle = index > 0 && index < slides.length - 1;
  return (
    <article className="slide-content" contentEditable={editing} suppressContentEditableWarning>
      {showTitle && (
        <header className="title-block">
          <span className="technical reveal" style={cue(100)}>
            {slides[index].section}
          </span>
          <h1 className="reveal" style={cue(index === 1 ? 1450 : 180)}>
            {slides[index].title}
          </h1>
          {subtitles[index] && (
            <p className="reveal" style={cue(650)}>
              {subtitles[index]}
            </p>
          )}
        </header>
      )}
      <div className="scene">
        <Scene />
      </div>
    </article>
  );
}
