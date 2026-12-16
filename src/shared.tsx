import { Link } from "react-router-dom";
import { games } from "./data";
import type { Digital } from "./data";
import type { Related } from "./content";

export function DigitalCard({ p }: { p: Digital }) {
  const inner = (
    <>
      <div className={`dcover ${p.filled ? "is-fill" : "is-line"}`}>
        <div className="dcover-top mono">
          <span>{p.tag}</span>
          <span>{p.count}</span>
        </div>
        <h3 className="dcover-title">
          {p.lines[0]}
          <br />
          {p.lines[1]}
        </h3>
      </div>
      <div className="dcaption">
        <span className="dcaption-name">{p.caption}</span>
        <span className="dcaption-arrow">↗</span>
      </div>
    </>
  );
  return p.href ? (
    <a className="dcard" href={p.href} target="_blank" rel="noreferrer">{inner}</a>
  ) : (
    <Link className="dcard" to={p.to!}>{inner}</Link>
  );
}

export function DigitalRows({ rows }: { rows: Digital[][] }) {
  return (
    <>
      {rows.map((row, i) => (
        <div className="dgrid" key={i}>
          {row.map((p) => (
            <DigitalCard key={p.count} p={p} />
          ))}
        </div>
      ))}
    </>
  );
}

export function GameRow() {
  return (
    <div className="game-row">
      {games.map((g) => (
        <Link key={g.name} className="game" to={g.to}>
          <div className={`game-cover ${g.cover === "blue" ? "is-fill" : "is-white"}`}>
            <img src={g.motif} alt="" />
          </div>
          <div className="mono game-meta">
            <span>{g.kind}</span>
            <span>VIEW GAME&nbsp; ↗</span>
          </div>
          <h3>{g.name}</h3>
          <p>{g.desc}</p>
        </Link>
      ))}
    </div>
  );
}

export function GraphicBlock() {
  return (
    <section className="graphic">
      <p className="mono sec-label light">06 / GRAPHIC DESIGN</p>
      <div className="graphic-head">
        <h2 className="sec-title t73 light">Graphic design</h2>
        <p>Typography, color and composition.</p>
      </div>
      <div className="graphic-caption">
        <p className="graphic-name">Graphic design portfolio</p>
        <div className="graphic-actions">
          <span className="mono">06 SELECTED PIECES</span>
          <Link className="btn btn-line light" to="/graphic-design/portfolio">View gallery&nbsp; →</Link>
        </div>
      </div>
    </section>
  );
}

const tabs = [
  { label: "Games", to: "/games" },
  { label: "Websites & Apps", to: "/websites-apps" },
  { label: "Graphic Design", to: "/graphic-design" },
];

export function SectionNav({ active }: { active: string }) {
  return (
    <div className="snav">
      <Link className="snav-home" to="/">←&nbsp; Portfolio home</Link>
      <div className="snav-tabs">
        {tabs.map((t) =>
          t.to === active ? (
            <div key={t.to} className="snav-tab is-active">{t.label}</div>
          ) : (
            <Link key={t.to} className="snav-tab" to={t.to}>{t.label}</Link>
          )
        )}
      </div>
    </div>
  );
}

export function SectionFooter({ right }: { right: string }) {
  return (
    <div className="sfoot mono">
      <p>HTET KYAW &nbsp;/&nbsp; PORTFOLIO</p>
      <p>{right}</p>
    </div>
  );
}

export function ProjectNav({ backTo, backLabel, crumb }: { backTo: string; backLabel: string; crumb: string }) {
  return (
    <div className="pnav">
      <Link className="pnav-back" to={backTo}>←&nbsp; {backLabel}</Link>
      <p className="mono pnav-crumb">{crumb}</p>
    </div>
  );
}

export function ProjectHero({ left, right, title, subtitle }: { left: string; right: string; title: string; subtitle: string }) {
  return (
    <div className="phero">
      <div className="phero-index mono">
        <p>{left}</p>
        <p>{right}</p>
      </div>
      <div className="phero-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

export function RelatedWork({ items }: { items: Related[] }) {
  return (
    <div className="related">
      <p className="related-title">Explore related work</p>
      <div className="related-row">
        {items.map((r) => (
          <Link key={r.to} className="related-link" to={r.to}>
            <span className="related-text">
              <span className="mono related-kicker">{r.kicker}</span>
              <span className="related-name">{r.title}</span>
            </span>
            <span className="related-arrow">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
