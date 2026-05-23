// header.jsx — top nav, logo wordmark, mobile drawer, footer

function Logo({ onClick }) {
  return (
    <div className="tsc-logo" onClick={onClick} role="button" tabIndex={0}>
      <div className="tsc-logo-mark">TSC</div>
      <div className="tsc-logo-text">
        <span className="l1">Toronto Shine</span>
        <span className="l2">Cleaning Co.</span>
      </div>
    </div>
  );
}

function Header({ route, navigate }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.classList.toggle("no-scroll", drawerOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [drawerOpen]);

  const nav = (r) => {
    setDrawerOpen(false);
    navigate(r);
  };

  const links = [
    { id: "home", label: "Home" },
    { id: "quote", label: "Get a Quote" },
    { id: "booking", label: "Book Now" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <React.Fragment>
      <header className={"tsc-header" + (scrolled ? " scrolled" : "")}>
        <div className="tsc-container">
          <div className="tsc-nav">
            <Logo onClick={() => nav("home")} />

            <nav className="tsc-nav-links" aria-label="Primary">
              {links.map((l) => (
                <a
                  key={l.id}
                  className={"tsc-nav-link" + (route === l.id ? " active" : "")}
                  onClick={() => nav(l.id)}
                  href="#"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            <div className="tsc-nav-cta">
              <a className="tsc-nav-phone" href="#" onClick={(e) => e.preventDefault()}>
                <IconPhone size={16} />
                (416) 555-0142
              </a>
              <button className="tsc-btn tsc-btn-teal tsc-btn-sm" onClick={() => nav("quote")}>
                Get a Quote
              </button>
              <button
                className={"tsc-burger" + (drawerOpen ? " open" : "")}
                onClick={() => setDrawerOpen((v) => !v)}
                aria-label="Menu"
              >
                <span></span><span></span><span></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={"tsc-drawer" + (drawerOpen ? " open" : "")}>
        {links.map((l) => (
          <a
            key={l.id}
            href="#"
            className={route === l.id ? "active" : ""}
            onClick={(e) => { e.preventDefault(); nav(l.id); }}
          >
            {l.label}
          </a>
        ))}
        <div className="ctas">
          <a className="tsc-nav-phone" href="#" onClick={(e) => e.preventDefault()}>
            <IconPhone size={16} />
            (416) 555-0142
          </a>
          <button className="tsc-btn tsc-btn-teal tsc-btn-block" onClick={() => nav("quote")}>
            Get a Free Quote
          </button>
        </div>
      </div>
    </React.Fragment>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="tsc-footer">
      <div className="tsc-container">
        <div className="tsc-footer-grid">
          <div className="tsc-footer-col">
            <Logo />
            <p style={{ color: "var(--tsc-slate)", fontSize: 14.5, lineHeight: 1.55, marginTop: 18, maxWidth: 320 }}>
              Toronto's most-loved cleaning team. Insured, background-checked,
              and obsessed with the details that make a home feel new again.
            </p>
            <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 10 }}>
              <span className="tsc-chip"><IconStar size={12} /> 4.8 · 406 Google reviews</span>
            </div>
          </div>
          <div className="tsc-footer-col">
            <h4>Services</h4>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("quote"); }}>Regular Cleaning</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("quote"); }}>Deep Clean</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("quote"); }}>Move In / Out</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("quote"); }}>Airbnb Turnover</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("quote"); }}>Office Cleaning</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("quote"); }}>Post-Construction</a>
          </div>
          <div className="tsc-footer-col">
            <h4>Company</h4>
            <a href="#" onClick={(e) => e.preventDefault()}>About</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Our Cleaners</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Careers</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Press</a>
            <a href="#" onClick={(e) => { e.preventDefault(); navigate("contact"); }}>Contact</a>
          </div>
          <div className="tsc-footer-col">
            <h4>Reach us</h4>
            <a href="#" onClick={(e) => e.preventDefault()}>(416) 555-0142</a>
            <a href="#" onClick={(e) => e.preventDefault()}>hello@torontoshine.ca</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Mon–Sun · 8am–8pm</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Greater Toronto Area</a>
          </div>
        </div>
        <div className="tsc-footer-bot">
          <span>© 2026 Toronto Shine Cleaning Co. All rights reserved.</span>
          <div style={{ display: "flex", gap: 18 }}>
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Terms</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Logo, Header, Footer });
