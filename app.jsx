// app.jsx — router + tweaks panel

const TSC_DEFAULTS = /*EDITMODE-BEGIN*/{
  "hero": "split",
  "accent": "bold",
  "svc": "icon",
  "dark": false
}/*EDITMODE-END*/;

function App() {
  const [route, setRoute] = React.useState("home");
  const [t, setTweak] = useTweaks(TSC_DEFAULTS);

  // Apply theme + tweaks to document root
  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", t.dark ? "dark" : "light");
    root.setAttribute("data-hero", t.hero);
    root.setAttribute("data-accent", t.accent);
    root.setAttribute("data-svc", t.svc);
  }, [t.dark, t.hero, t.accent, t.svc]);

  const navigate = React.useCallback((r) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  let page = null;
  if (route === "home")    page = <HomePage    navigate={navigate} t={t} />;
  if (route === "quote")   page = <QuotePage   navigate={navigate} t={t} />;
  if (route === "contact") page = <ContactPage navigate={navigate} t={t} />;
  if (route === "booking") page = <BookingPage navigate={navigate} t={t} />;

  return (
    <div className="tsc-app" data-screen-label={`Toronto Shine Cleaning — ${route}`}>
      <Header route={route} navigate={navigate} />
      <main style={{ flex: 1 }}>{page}</main>
      <Footer navigate={navigate} />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Layout" />
        <TweakRadio
          label="Hero"
          value={t.hero}
          options={["split", "centered"]}
          onChange={(v) => setTweak("hero", v)}
        />
        <TweakRadio
          label="Service cards"
          value={t.svc}
          options={["icon", "number"]}
          onChange={(v) => setTweak("svc", v)}
        />

        <TweakSection label="Accent" />
        <TweakRadio
          label="Teal intensity"
          value={t.accent}
          options={["subtle", "bold"]}
          onChange={(v) => setTweak("accent", v)}
        />

        <TweakSection label="Theme" />
        <TweakToggle
          label="Dark mode"
          value={t.dark}
          onChange={(v) => setTweak("dark", v)}
        />

        <TweakSection label="Jump to page" />
        <div style={{ display: "grid", gap: 6 }}>
          {[
            { id: "home", label: "Home" },
            { id: "quote", label: "Get a Quote" },
            { id: "booking", label: "Book Now" },
            { id: "contact", label: "Contact" },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => navigate(p.id)}
              style={{
                padding: "8px 12px", textAlign: "left",
                border: "1px solid rgba(0,0,0,0.08)",
                background: route === p.id ? "rgba(45,212,191,0.15)" : "rgba(255,255,255,0.5)",
                borderRadius: 8, fontSize: 12,
                color: route === p.id ? "#0F172A" : "#475569",
                fontWeight: route === p.id ? 600 : 500,
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </TweaksPanel>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
