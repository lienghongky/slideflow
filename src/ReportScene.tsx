import { Brand, cue, Icon } from "./DeckArt";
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
import type { SlideId } from "./report";

const pad = (value: number) => String(value).padStart(2, "0");

function Opening() {
  return (
    <div className="r-opening">
      <div className="r-opening-intro">
        <Brand />
        <h1 className="r-opening-title">{reportTitle}</h1>
      </div>
      <div className="r-opening-bottom">
        <strong>{department}</strong>
        <span>{position}</span>
      </div>
    </div>
  );
}

function EmIntroduction() {
  return (
    <div className="em-intro-copy">
      <p className="reveal" style={cue(1100)}>The onboard system brings vessel activity, video, and device status into one monitoring workflow.</p>
      <dl className="reveal" style={cue(1800)}>
        <div><dt>EMR</dt><dd>Record onboard video and vessel activity.</dd></div>
        <div><dt>REM</dt><dd>Monitor device status remotely from shore.</dd></div>
        <div><dt>EMP</dt><dd>Process and manage data for reporting.</dd></div>
      </dl>
    </div>
  );
}

function BasicInformation() {
  const identity = [
    ["Name", "[Your Name]"],
    ["Position", position],
    ["Department", department],
    ["Date of Joining", "[Date]"],
  ];
  return (
    <div className="r-basic">
      <div className="r-identity">
        {identity.map(([label, value], index) => (
          <div className="r-identity-cell reveal" style={cue(850 + index * 120)} key={label}>
            <span className="technical">{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="r-responsibilities">
        <span className="technical reveal" style={cue(1400)}>Responsibilities</span>
        <ul>
          {responsibilities.map((item, index) => (
            <li className="reveal" style={cue(1650 + index * 140)} key={item}>
              <span>{pad(index + 1)}</span>{item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function AchievementHero({ index }: { index: 0 | 1 }) {
  const achievement = achievements[index];
  return (
    <div className="r-achievement-hero">
      <div className="r-achievement-main zoom-in" style={cue(650, 1000)}>
        <div className="r-card-top">
          <span className="r-icon"><Icon name={index === 0 ? "software" : "hardware"} /></span>
          <span className="technical">{achievement.category}</span>
        </div>
        <h2>{achievement.task}</h2>
        <p>{achievement.result}</p>
      </div>
      <div className="r-achievement-index reveal" style={cue(1750)}>
        <strong>{pad(index + 1)}</strong>
        <span className="technical">2026 achievement</span>
      </div>
    </div>
  );
}

function PairedAchievements() {
  return (
    <div className="r-two-cards">
      {achievements.slice(2).map((item, index) => (
        <article className="r-feature-card zoom-in" style={cue(850 + index * 350, 850)} key={item.task}>
          <div className="r-card-top">
            <span className="r-icon"><Icon name={index === 0 ? "radar" : "document"} /></span>
            <span className="technical">{item.category} · {pad(index + 3)}</span>
          </div>
          <h2>{item.task}</h2>
          <p>{item.result}</p>
        </article>
      ))}
    </div>
  );
}

function ChallengeCard({ index }: { index: number }) {
  const item = challenges[index];
  return (
    <article className="r-pair-card reveal" style={cue(700 + index * 220)}>
      <div className="r-pair-number">{pad(index + 1)}</div>
      <div>
        <span className="technical">Issue / challenge</span>
        <h2>{item.issue}</h2>
      </div>
      <div className="r-response">
        <span className="technical">Improvement effort / solution</span>
        <p>{item.response}</p>
      </div>
    </article>
  );
}

function Challenges() {
  return (
    <div className="r-pair-grid">
      {challenges.map((_, index) => <ChallengeCard key={index} index={index} />)}
    </div>
  );
}

function Outstanding() {
  return (
    <div className="r-outstanding-grid">
      {outstanding.map((item, index) => (
        <article className="r-outstanding-card reveal" style={cue(800 + index * 240)} key={item.item}>
          <span className="technical">Outstanding item {pad(index + 1)}</span>
          <h2>{item.item}</h2>
          <div className="r-card-rule" />
          <span className="technical">Future improvement measure</span>
          <p>{item.action}</p>
        </article>
      ))}
    </div>
  );
}

function FleetObjective() {
  return (
    <div className="r-fleet-objective">
      <div className="r-fleet-copy zoom-in" style={cue(600, 1100)}>
        <span className="technical">2027 primary goal · target</span>
        <strong>~200</strong>
        <span className="r-fleet-unit">existing vessels</span>
        <p>Deliver the new EM system into production and replace legacy EM systems across the fleet.</p>
      </div>
      <div className="r-fleet-target reveal" style={cue(1700, 800)}>
        <strong>100%</strong>
        <span className="technical">Fleet transition target</span>
      </div>
    </div>
  );
}

function PlanCards({ start }: { start: 0 | 2 }) {
  return (
    <div className="r-plan-grid">
      {workPlan.slice(start, start + 2).map((item, index) => (
        <article className="r-plan-card zoom-in" style={cue(800 + index * 400, 850)} key={item.activity}>
          <span className="technical">{item.category}</span>
          <div className="r-plan-icon"><Icon name={start === 0 ? (index === 0 ? "radar" : "network") : (index === 0 ? "data" : "software")} /></div>
          <h2>{item.activity}</h2>
          <p>{item.plan}</p>
        </article>
      ))}
    </div>
  );
}

function RecommendationCards({ start }: { start: 0 | 2 }) {
  return (
    <div className="r-rec-grid">
      {recommendations.slice(start, start + 2).map((item, index) => (
        <article className="r-rec-card reveal" style={cue(800 + index * 350)} key={item.title}>
          <span className="technical">Recommendation {pad(start + index + 1)}</span>
          <h2>{item.title}</h2>
          <ul>
            {item.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </article>
      ))}
    </div>
  );
}

function Closing() {
  return (
    <div className="r-closing">
      <div className="r-closing-copy">
        <span className="technical reveal" style={cue(1050)}>SUNCOM · Long-term direction</span>
        <h1 className="reveal" style={cue(1300, 850)}>From development<br />to delivery.</h1>
        <p className="reveal" style={cue(2100, 750)}>
          Contribute beyond individual software implementation toward technical ownership,
          scalable product development and the company's broader technology strategy.
        </p>
      </div>
      <div className="r-closing-timeline">
        <div className="reveal" style={cue(3400)}><strong>2026</strong><span>Develop and validate the EM system</span></div>
        <div className="reveal" style={cue(4100)}><strong>2027</strong><span>Deploy and transition the fleet</span></div>
        <div className="reveal" style={cue(4800)}><strong>Beyond</strong><span>Build reusable software platforms</span></div>
      </div>
      <div className="r-closing-brand reveal" style={cue(5900, 900)}><Brand /></div>
    </div>
  );
}

const scenes: Record<SlideId, () => React.ReactNode> = {
  cover: Opening,
  em: EmIntroduction,
  role: BasicInformation,
  development: () => <AchievementHero index={0} />,
  legacy: () => <AchievementHero index={1} />,
  evaluation: PairedAchievements,
  challenges: Challenges,
  readiness: Outstanding,
  fleet: FleetObjective,
  deployment: () => <PlanCards start={0} />,
  growth: () => <PlanCards start={2} />,
  vision: () => <RecommendationCards start={0} />,
  strategy: () => <RecommendationCards start={2} />,
  closing: Closing,
};

export default function ReportScene({ index, editing, departing = false }: { index: number; editing: boolean; departing?: boolean }) {
  const Scene = scenes[slides[index].id];
  const showTitle = index > 0 && index < slides.length - 1;
  return (
    <article
      className="slide-content"
      data-full-scene={!showTitle || undefined}
      data-departing={departing || undefined}
      aria-hidden={departing || undefined}
      inert={departing || undefined}
      contentEditable={editing}
      suppressContentEditableWarning
    >
      {showTitle && (
        <header className="title-block r-title-block">
          <span className="technical reveal" style={cue(300)}>{slides[index].section}</span>
          <h1 className="reveal" style={cue(800, 750)}>{slides[index].title}</h1>
        </header>
      )}
      <div className="scene r-scene"><Scene /></div>
    </article>
  );
}
