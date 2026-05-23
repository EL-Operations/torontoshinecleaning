// home.jsx — Home page composition

const SERVICES = [
  { id: 1, name: "Regular Cleaning", icon: "IconBroom",
    desc: "Weekly or biweekly upkeep that keeps your home calm and consistent." },
  { id: 2, name: "Deep Clean", icon: "IconSparkles",
    desc: "Top-to-bottom reset — baseboards, grout, behind appliances, the works." },
  { id: 3, name: "Move In / Out", icon: "IconDoorEnter",
    desc: "Hand over (or arrive at) a spotless place. Cabinet interiors included." },
  { id: 4, name: "Airbnb Turnover", icon: "IconHome",
    desc: "Hotel-grade resets between guests. We restock linens too." },
  { id: 5, name: "Office Cleaning", icon: "IconBuilding",
    desc: "After-hours offices kept fresh on a schedule that fits your team." },
  { id: 6, name: "Post-Construction", icon: "IconHammer",
    desc: "Dust gone, surfaces sealed, ready for the day-one photo." },
];

const REVIEWS = [
  {
    name: "Priya M.", initials: "PM", date: "2 weeks ago",
    text: "Honestly the cleanest my place has ever been. They moved the couch and got dust I didn't know existed. Booking took 90 seconds.",
  },
  {
    name: "Daniel K.", initials: "DK", date: "1 month ago",
    text: "Used them for an Airbnb turnover in Liberty Village. Linens restocked, kitchen sparkling. Guests already left a 5-star review.",
  },
  {
    name: "Sara A.", initials: "SA", date: "3 weeks ago",
    text: "Same cleaner each visit, which my dog appreciates. Texts before they arrive. Never had to chase them on anything.",
  },
];

function HomePage({ navigate, t }) {
  return (
    <div className="tsc-page">
      {/* HERO */}
      <section className="tsc-hero">
        <div className="tsc-container">
          <div className="tsc-hero-grid">
            <div>
              <span className="tsc-chip reveal reveal-1"><IconHeart size={12}/> Toronto's most-loved cleaning team</span>
              <h1 className="tsc-display reveal reveal-2">
                A home that{" "}
                <CycleWord words={["actually feels", "smells", "looks", "stays"]} />
                {" "}clean — without lifting a finger.
              </h1>
              <p className="tsc-lead reveal reveal-3" style={{ maxWidth: 520 }}>
                Vetted, insured cleaners. Flat-rate pricing in 60 seconds.
                One tap to book, text updates, and a 100% sparkle guarantee.
              </p>
              <div className="tsc-hero-ctas reveal reveal-4">
                <button className="tsc-btn tsc-btn-teal tsc-btn-lg" onClick={() => navigate("booking")}>
                  Book Now <IconArrowRight size={18}/>
                </button>
                <button className="tsc-btn tsc-btn-ghost tsc-btn-lg" onClick={() => navigate("quote")}>
                  Get an Instant Quote
                </button>
              </div>
              <div className="tsc-hero-meta reveal reveal-5">
                <span><b>60-second</b> quote</span>
                <span><b>Same-week</b> availability</span>
                <span><b>No</b> contracts</span>
              </div>
            </div>

            <div className="reveal reveal-art">
              <HeroComposition accent={t.accent} />
            </div>
          </div>

          {t.hero === "centered" && <HeroMosaic />}
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="tsc-trust">
        <div className="tsc-container">
          <div className="tsc-trust-inner">
            <div className="tsc-trust-logos">
              <span className="tsc-trust-logo">Forbes</span>
              <span className="tsc-trust-logo" style={{ fontStyle: "italic" }}>Business Insider</span>
              <span className="tsc-trust-logo">BlogTO</span>
              <span className="tsc-trust-logo" style={{ fontFamily: "var(--tsc-font-ui)", fontWeight: 800 }}>Toronto Life</span>
            </div>
            <div className="tsc-trust-rating">
              <span className="num">4.8</span>
              <div>
                <div className="tsc-stars">★★★★★</div>
                <div className="meta">406 Google Reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="tsc-section">
        <div className="tsc-container">
          <Reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
            <div>
              <span className="tsc-eyebrow">What we clean</span>
              <h2 className="tsc-display" style={{ fontSize: "clamp(30px, 4vw, 48px)", marginTop: 10, maxWidth: 620 }}>
                Six services. Every one done like it's our own home.
              </h2>
            </div>
            <button className="tsc-btn tsc-btn-ghost" onClick={() => navigate("quote")}>
              See pricing <IconArrowRight size={16}/>
            </button>
          </Reveal>

          <div className="tsc-services-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
          }}>
            {SERVICES.map((s, i) => {
              const Icon = window[s.icon];
              return (
                <Reveal as="button" key={s.id} delay={Math.min(i, 4)} className="tsc-service-card" onClick={() => navigate("quote")}>
                  <span className="num">0{s.id}</span>
                  <div className="icon-wrap">
                    <Icon size={26} />
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                  <span className="arrow">
                    Get a quote <IconArrowRight size={14}/>
                  </span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="tsc-section" style={{ background: "var(--tsc-white)", borderBlock: "1px solid var(--tsc-border-soft)" }}>
        <div className="tsc-container">
          <Reveal style={{ textAlign: "center", maxWidth: 640, margin: "0 auto 48px" }}>
            <span className="tsc-eyebrow">How it works</span>
            <h2 className="tsc-display" style={{ fontSize: "clamp(30px, 4vw, 48px)", marginTop: 10 }}>
              Three steps. Then go live your life.
            </h2>
          </Reveal>

          <div className="tsc-steps">
            <Reveal as="div" delay={1} className="tsc-step">
              <div className="n">01</div>
              <h3>Book in 60 seconds</h3>
              <p>Pick a service, date, and time. We confirm by text within minutes — no phone calls, no quotes that take three days.</p>
              <span className="dash"></span>
            </Reveal>
            <Reveal as="div" delay={2} className="tsc-step">
              <div className="n">02</div>
              <h3>We clean</h3>
              <p>A vetted, insured cleaner arrives with all supplies. Same person each visit when you book recurring.</p>
              <span className="dash"></span>
            </Reveal>
            <Reveal as="div" delay={3} className="tsc-step">
              <div className="n">03</div>
              <h3>You relax</h3>
              <p>Walk in to a home that smells right and looks even better. Not perfect? We'll come back within 24 hours, free.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="tsc-section">
        <div className="tsc-container">
          <Reveal style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 40 }}>
            <div>
              <span className="tsc-eyebrow">What clients say</span>
              <h2 className="tsc-display" style={{ fontSize: "clamp(30px, 4vw, 48px)", marginTop: 10 }}>
                406 reviews. <span style={{ color: "var(--tsc-teal-deep)", fontStyle: "italic", fontWeight: 500 }}>4.8 average.</span>
              </h2>
            </div>
            <a href="#" onClick={(e) => e.preventDefault()} className="tsc-btn tsc-btn-ghost">
              Read all reviews <IconArrowRight size={16}/>
            </a>
          </Reveal>
          <div className="tsc-reviews">
            {REVIEWS.map((r, i) => (
              <Reveal as="article" key={r.name} delay={Math.min(i + 1, 4)} className="tsc-review">
                <div className="top">
                  <div className="tsc-stars" style={{ fontSize: 14 }}>★★★★★</div>
                  <span className="gbadge">
                    <svg width="14" height="14" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.46 1.18 4.93l3.66-2.83z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"/></svg>
                    Google
                  </span>
                </div>
                <blockquote>"{r.text}"</blockquote>
                <div className="by">
                  <div className="av">{r.initials}</div>
                  <div>
                    <div className="nm">{r.name}</div>
                    <div className="dt">{r.date}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="tsc-section-tight">
        <div className="tsc-container">
          <Reveal className="tsc-cta-banner">
            <div style={{ position: "relative", zIndex: 2 }}>
              <span className="tsc-chip tsc-chip-dark">Limited — Spring openings</span>
              <h2>Book your first clean today.</h2>
              <p>$30 off your first visit when you book this week. No contracts, no obligation, no awkward phone calls.</p>
              <div className="actions">
                <button className="tsc-btn tsc-btn-teal tsc-btn-lg" onClick={() => navigate("booking")}>
                  Book Now <IconArrowRight size={18}/>
                </button>
                <button className="tsc-btn tsc-btn-ghost tsc-btn-lg" style={{ background: "transparent", color: "var(--tsc-white)", borderColor: "rgba(255,255,255,0.25)" }} onClick={() => navigate("quote")}>
                  Get a quote first
                </button>
              </div>
            </div>
            <div style={{ position: "absolute", inset: 0, opacity: 0.55 }}>
              <BannerStripes />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { HomePage });
