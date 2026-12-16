import { Link } from "react-router-dom";
import { digitalPage } from "./data";
import { bmccJourneys, bmccRelated, cunyImgs, cunyRelated, gallery, graphicRelated, studies } from "./content";
import type { Block, Study } from "./content";
import { BMCC_URL } from "./data";
import {
  DigitalRows, GameRow, GraphicBlock, ProjectHero, ProjectNav, RelatedWork, SectionFooter, SectionNav,
} from "./shared";

/* ---------- Section pages ---------- */

export function GamesPage() {
  return (
    <div className="page">
      <SectionNav active="/games" />
      <section className="games">
        <p className="mono sec-label">04 / GAME PROJECTS</p>
        <h2 className="sec-title t80">Games</h2>
        <GameRow />
      </section>
      <SectionFooter right="GAMES" />
    </div>
  );
}

export function WebsitesAppsPage() {
  return (
    <div className="page">
      <SectionNav active="/websites-apps" />
      <section className="digital">
        <p className="mono sec-label">05 / DIGITAL DESIGN</p>
        <h2 className="sec-title t77">Websites &amp; apps</h2>
        <p className="digital-desc">Website redesigns, community sites, a student app, and a game design website.</p>
        <DigitalRows rows={digitalPage} />
      </section>
      <SectionFooter right="WEBSITES & APPS" />
    </div>
  );
}

export function GraphicDesignPage() {
  return (
    <div className="page">
      <SectionNav active="/graphic-design" />
      <GraphicBlock />
      <SectionFooter right="GRAPHIC DESIGN" />
    </div>
  );
}

/* ---------- Graphic design gallery ---------- */

export function GraphicPortfolioPage() {
  return (
    <div className="page">
      <div className="pnav">
        <Link className="pnav-back" to="/graphic-design">←&nbsp; Back to Graphic Design</Link>
        <p className="mono pnav-crumb">HTET KYAW &nbsp;/&nbsp; PORTFOLIO</p>
      </div>
      <ProjectHero left="06 / GRAPHIC DESIGN" right="06 SELECTED PIECES" title="Graphic design" subtitle="Typography, color and composition." />
      <section className="gallery">
        <div className="gallery-head">
          <p className="gallery-title">Selected work</p>
          <p className="mono">POSTERS &nbsp;/&nbsp; COLLAGE &nbsp;/&nbsp; STUDIES</p>
        </div>
        <div className="gallery-rows">
          {gallery.map((row, r) => (
            <div className="gallery-row" key={r}>
              {row.items.map((it) => (
                <figure className="art" key={it.idx}>
                  <div className="art-display" style={{ height: row.h }}>
                    <img src={it.img} alt="" style={{ width: it.w, height: it.ih }} />
                  </div>
                  <figcaption>
                    <div className="art-top">
                      <span className="art-title">{it.title}</span>
                      <span className="mono art-idx">{it.idx}</span>
                    </div>
                    <p className="mono art-sub">{it.sub}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>
      <RelatedWork items={graphicRelated} />
      <SectionFooter right="GRAPHIC DESIGN" />
    </div>
  );
}

/* ---------- Generic case study (Paws, NYC, RRAH, NEON, Twine, Bitsy, Godot) ---------- */

function Caption({ kicker, title, text }: { kicker: string; title: string; text: string }) {
  return (
    <div className="cap">
      <p className="mono cap-kicker">{kicker}</p>
      <p className="cap-title">{title}</p>
      <p className="cap-text">{text}</p>
    </div>
  );
}

function BlockView({ b }: { b: Block }) {
  if (b.kind === "feature") {
    return (
      <div className="feature">
        <div className="feature-img" style={{ width: b.w, height: b.h, aspectRatio: `${b.w} / ${b.h}` }}>
          <img src={b.img} alt="" />
        </div>
        <Caption kicker={b.kicker} title={b.title} text={b.text} />
      </div>
    );
  }
  return (
    <div className="pair">
      {b.items.map((it) => (
        <div className="pair-col" key={it.kicker}>
          <div className="pair-img" style={{ height: b.h }}>
            <img src={it.img} alt="" />
          </div>
          <Caption kicker={it.kicker} title={it.title} text={it.text} />
        </div>
      ))}
    </div>
  );
}

export function CaseStudyPage({ id }: { id: keyof typeof studies }) {
  const s: Study = studies[id];
  return (
    <div className="page">
      <ProjectNav backTo={s.backTo} backLabel={s.backLabel} crumb={s.crumb} />
      <ProjectHero left={s.indexLeft} right={s.indexRight} title={s.title} subtitle={s.subtitle} />
      <div className="overview">
        <div className="overview-text">
          <p className="mono ov-kicker">01 / OVERVIEW</p>
          <p className="ov-body">{s.overview}</p>
          <p className="mono ov-tag">{s.tag}</p>
        </div>
        <a className="linkcard" href={s.link.href} target="_blank" rel="noreferrer">
          <p className="mono lc-kicker">{s.link.kicker}</p>
          <p className={`lc-label${s.link.underline ? " is-underlined" : ""}`}>{s.link.label}</p>
          <p className="lc-sub">{s.link.sub}</p>
        </a>
      </div>
      <div className="media">
        <div className="rule" />
        <div className="mono media-head">
          <p>{s.walkKicker}</p>
          <p>{s.walkCount}</p>
        </div>
        {s.blocks.map((b, i) => (
          <div className="media-block" key={i}>
            {i > 0 && <div className="rule" />}
            <BlockView b={b} />
          </div>
        ))}
      </div>
      <RelatedWork items={s.related} />
    </div>
  );
}

/* ---------- CUNY Arts ---------- */

export function CunyPage() {
  return (
    <div className="page">
      <ProjectNav backTo="/websites-apps" backLabel="Back to Websites & Apps" crumb="PORTFOLIO  /  DIGITAL DESIGN" />
      <ProjectHero left="PROJECT 01" right="01 / 06" title="CUNY Arts" subtitle="Website redesign" />
      <div className="cuny-over">
        <div className="cuny-desc">
          <p className="mono ov-kicker">01 / OVERVIEW</p>
          <p className="cuny-body">The CUNY Arts website redesign helps students find campus cultural venues by borough and discover partner perks, events, and internships across New York City.</p>
        </div>
        <div className="cuny-links">
          <button className="quick" onClick={() => document.getElementById("cuny-media")?.scrollIntoView({ behavior: "smooth" })}>
            <span className="mono quick-kicker">QUICK JUMP</span>
            <span className="quick-label">View website screens&nbsp; ↓</span>
          </button>
          <a className="proto" href="https://www.figma.com/proto/4GsAxN3859YKtclOgp5Tyl/Htet-Kyaw-MMP200-Midterm-CUNY-ARTS-REDESIGN?node-id=1-19&t=ntEQiPRxN8HzebWf-1&scaling=fit-width&content-scaling=fixed" target="_blank" rel="noreferrer">
            Open the CUNY Arts prototype ↗
          </a>
        </div>
      </div>
      <div className="cuny-media" id="cuny-media">
        <div className="mono cuny-media-head">
          <p>02 / PROJECT MEDIA</p>
          <p>WEBSITE SCREENS</p>
        </div>
        <div className="slots">
          {[
            { n: "MEDIA 01", t: "HOMEPAGE", img: cunyImgs.home, title: "CUNY Arts homepage", sub: "Explore cultural centers across the five boroughs." },
            { n: "MEDIA 02", t: "DIRECTORY", img: cunyImgs.access, title: "Special Access directory", sub: "Find partner offers and student opportunities." },
          ].map((m) => (
            <div className="slot" key={m.n}>
              <div className="mono slot-head"><p>{m.n}</p><p>{m.t}</p></div>
              <div className="slot-shot"><img src={m.img} alt="" /></div>
              <div className="slot-cap"><p className="slot-title">{m.title}</p><p className="slot-sub">{m.sub}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="decisions">
        <div className="dec-head">
          <p className="mono dec-kicker">03 / DESIGN DECISIONS</p>
          <p className="dec-title">Two ways to explore CUNY Arts</p>
        </div>
        <div className="dec-body">
          <div className="dec-list">
            <div className="dec-item">
              <p className="mono dec-k">01 / CULTURAL CENTERS</p>
              <p className="dec-h">Start with a borough</p>
              <p className="dec-p">The homepage groups cultural centers by borough. Choosing Brooklyn opens a list of six venues and programs, each labeled with its campus.</p>
            </div>
            <div className="dec-item">
              <p className="mono dec-k">02 / SPECIAL ACCESS</p>
              <p className="dec-h">Browse by interest</p>
              <p className="dec-p">Special Access groups offers and opportunities by category, with jump links to art, science, performance, and internships.</p>
            </div>
          </div>
          <div className="dec-example">
            <p className="mono dec-ex-k">SCREEN DETAIL / BROOKLYN</p>
            <div className="dec-shot"><img src={cunyImgs.brooklyn} alt="" /></div>
            <p className="dec-ex-p">Brooklyn’s directory shows each venue alongside its campus.</p>
          </div>
        </div>
      </div>
      <RelatedWork items={cunyRelated} />
    </div>
  );
}

/* ---------- BMCC Connect ---------- */

export function BmccPage() {
  return (
    <div className="page">
      <ProjectNav backTo="/websites-apps" backLabel="Back to Websites & Apps" crumb="PORTFOLIO  /  DIGITAL DESIGN" />
      <ProjectHero left="PROJECT 04" right="04 / 06" title="BMCC Connect" subtitle="Mobile app design · Campus life" />
      <div className="bmcc-over">
        <div className="bmcc-prob">
          <p className="mono ov-kicker">01 / OVERVIEW</p>
          <p className="bmcc-body">Campus updates were scattered across flyers, inboxes, and group chats. BMCC Connect brings events, student ID offers, and campus Q&amp;A together so commuters and online students can keep up from anywhere.</p>
        </div>
        <div className="bmcc-ref">
          <p className="mono">HIGH-FIDELITY PROTOTYPE</p>
          <a href={BMCC_URL} target="_blank" rel="noreferrer">View original design ↗</a>
        </div>
      </div>
      <div className="journeys">
        <div className="journeys-head">
          <p className="mono">02 / SELECTED SCREENS</p>
          <p className="journeys-title">Three student journeys</p>
        </div>
        {bmccJourneys.map((j) => (
          <div className="journey" key={j.title}>
            <div className="journey-sum">
              <p className="journey-title">{j.title}</p>
              <p className="journey-sub">{j.sub}</p>
            </div>
            <div className="screens">
              {j.screens.map((s) => (
                <div className="screen" key={s.label}>
                  <div className="screen-img"><img src={s.img} alt="" /></div>
                  <p className="mono screen-label">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <RelatedWork items={bmccRelated} />
      <div className="mono pfoot">
        <p>HTET KYAW &nbsp;/&nbsp; PORTFOLIO</p>
        <p>CONCEPT DESIGN &nbsp;/&nbsp; EVENTS AND OFFERS ARE ILLUSTRATIVE</p>
      </div>
    </div>
  );
}
