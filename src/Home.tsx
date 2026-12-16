import { Link } from "react-router-dom";
import { asset, digital, navItems, projectIndex } from "./data";
import { DigitalRows, GameRow, GraphicBlock } from "./shared";

function scrollToId(id: string) {
  if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
  else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Home() {
  return (
    <div className="page" id="top">
      {/* Masthead */}
      <header className="masthead">
        <div className="masthead-inner">
          <nav className="nav" aria-label="Portfolio navigation">
            {navItems.map((item, i) => {
              const cls = `nav-btn${i === 0 ? " is-active" : ""}${"wide" in item ? " wide" : ""}`;
              return item.kind === "scroll" ? (
                <button key={item.label} className={cls} onClick={() => scrollToId(item.target)}>
                  {item.label}
                </button>
              ) : (
                <Link key={item.label} className={cls} to={item.to}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <p className="mono m-label m-left">INDEPENDENT DESIGN PORTFOLIO</p>
          <p className="mono m-label m-right">WEB &nbsp;/&nbsp; GAMES &nbsp;/&nbsp; GRAPHIC DESIGN</p>
          <h1 className="m-name">HTET KYAW</h1>
          <div className="m-portrait">
            <img src={asset("portrait.png")} alt="" />
          </div>
          <div className="m-divider" />
          <p className="m-portfolio">PORTFOLIO</p>
        </div>
      </header>

      {/* 01 Hero */}
      <section className="hero">
        <div className="hero-panel">
          <div className="hero-intro">
            <p className="mono hero-kicker">01 / DESIGN PRACTICE</p>
            <h2 className="hero-title">
              WEB. GAMES.
              <br />
              GRAPHIC DESIGN.
            </h2>
            <div className="hero-foot">
              <p className="hero-desc">From websites for local communities to small experiments in play.</p>
              <button className="btn btn-fill btn-explore" onClick={() => scrollToId("projects")}>
                Explore selected work&nbsp; ↓
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured project */}
      <section className="featured">
        <div className="featured-card">
          <Link className="featured-title" to="/projects/red-rum-art-haus">
            <p className="mono">FEATURED PROJECT</p>
            <h2>
              RED RUM
              <br />
              ART HAUS
            </h2>
          </Link>
          <div className="featured-details">
            <div className="featured-head">
              <p className="mono">CAMPAIGN WEBSITE</p>
              <h3>Under the Skin</h3>
            </div>
            <p className="featured-text">A website for the Under the Skin campaign.</p>
            <Link className="btn btn-fill btn-view" to="/projects/red-rum-art-haus">
              View project&nbsp; ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 02 About */}
      <section className="about" id="about">
        <div className="about-cols">
          <div className="about-heading">
            <p className="mono">02 / ABOUT</p>
            <h2>
              A little
              <br />
              about me.
            </h2>
          </div>
          <div className="about-text">
            <p className="about-lead">
              I’m Htet Kyaw, a Multimedia Programming and Design student at BMCC. I design websites, make games, and explore graphic design.
            </p>
            <p className="about-body">
              My work ranges from redesigning cultural and community sites to experimenting with interactive stories and small games.
            </p>
            <p className="mono about-tags">WEB DESIGN &nbsp;/&nbsp; GAME DESIGN &nbsp;/&nbsp; VISUAL DESIGN</p>
          </div>
        </div>
      </section>

      {/* 03 Project index */}
      <section className="index" id="projects">
        <p className="mono sec-label">03 / PROJECT INDEX</p>
        <div className="index-spacer" aria-hidden="true" />
        <h2 className="sec-title t79">Selected work</h2>
        <div className="matrix">
          {[projectIndex.slice(0, 4), projectIndex.slice(4)].map((row, r) => (
            <div className="matrix-row" key={r}>
              {row.map((p, c) => {
                const filled = (r + c) % 2 === 0;
                return (
                  <Link key={p.n} to={p.to} className={`cell ${filled ? "is-fill" : "is-line"}`}>
                    <span className="mono cell-n">{p.n}</span>
                    <span className="cell-label">
                      <strong>{p.title}</strong>
                      <span>{p.sub}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      {/* 04 Games */}
      <section className="games">
        <p className="mono sec-label">04 / GAME PROJECTS</p>
        <div className="sec-head">
          <h2 className="sec-title t80">Games</h2>
          <Link className="btn btn-line" to="/games">Browse Games&nbsp; →</Link>
        </div>
        <GameRow />
      </section>

      {/* 05 Websites & apps */}
      <section className="digital">
        <p className="mono sec-label">05 / DIGITAL DESIGN</p>
        <h2 className="sec-title t77">Websites &amp; apps</h2>
        <div className="sec-head">
          <p className="digital-desc">Website redesigns, community sites, a student app, and a game design website.</p>
          <Link className="btn btn-line" to="/websites-apps">Browse Websites &amp; Apps&nbsp; →</Link>
        </div>
        <DigitalRows rows={digital} />
      </section>

      {/* 06 Graphic design */}
      <GraphicBlock />

      {/* 07 Contact */}
      <section className="contact" id="contact">
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="mono">07 / CONTACT</p>
            <h2>
              LET’S
              <br />
              CONNECT.
            </h2>
            <p className="contact-copy">Have a project in mind? I’d love to hear from you.</p>
          </div>
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = String(formData.get("name"));
              const email = String(formData.get("email"));
              const message = String(formData.get("message"));
              const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
              const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
              window.location.href = `mailto:htetkyaw.ethan@gmail.com?subject=${subject}&body=${body}`;
            }}
          >
            <h3>Send me a message</h3>
            <div className="field-row">
              <label className="field">
                <span className="mono">Name</span>
                <input name="name" type="text" placeholder="Your name" required />
              </label>
              <label className="field">
                <span className="mono">Email</span>
                <input name="email" type="email" placeholder="you@example.com" required />
              </label>
            </div>
            <label className="field">
              <span className="mono">Message</span>
              <textarea name="message" placeholder="Tell me what you have in mind." required />
            </label>
            <button className="btn btn-fill btn-view" type="submit">Send message&nbsp; ↗</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <p className="mono">HTET KYAW &nbsp;/&nbsp; DESIGN PORTFOLIO</p>
          <button className="btn btn-fill btn-top" onClick={() => scrollToId("top")}>
            Back to top&nbsp; ↑
          </button>
        </div>
      </footer>
    </div>
  );
}
