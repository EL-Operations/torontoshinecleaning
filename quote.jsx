// quote.jsx — 5-step quote form with full state, validation, live summary

const SVC_TYPES = [
  { id: "regular", name: "Regular Cleaning", desc: "Recurring upkeep · weekly or biweekly", base: 139, icon: "IconBroom" },
  { id: "deep",    name: "Deep Clean",       desc: "Full reset · baseboards, grout, behind appliances", base: 219, icon: "IconSparkles" },
  { id: "movein",  name: "Move In / Out",    desc: "Empty-home clean · cabinet interiors included", base: 249, icon: "IconDoorEnter" },
  { id: "office",  name: "Office Cleaning",  desc: "After-hours · scheduled to fit your team", base: 189, icon: "IconBuilding" },
];

const SIZES = [
  { id: "studio", name: "Studio",     sub: "≤ 500 sq ft", mult: 0.8 },
  { id: "1bed",   name: "1 Bedroom",  sub: "500–800 sq ft", mult: 1.0 },
  { id: "2bed",   name: "2 Bedroom",  sub: "800–1,200 sq ft", mult: 1.25 },
  { id: "3bed",   name: "3 Bedroom",  sub: "1,200–1,800 sq ft", mult: 1.55 },
  { id: "4bed",   name: "4 Bedroom+", sub: "1,800+ sq ft", mult: 1.9 },
];

const EXTRAS = [
  { id: "oven",    name: "Inside Oven",    price: 35 },
  { id: "fridge",  name: "Inside Fridge",  price: 35 },
  { id: "laundry", name: "Laundry & Folding", price: 25 },
  { id: "windows", name: "Interior Windows", price: 45 },
  { id: "cabinets",name: "Inside Cabinets", price: 40 },
  { id: "pet",     name: "Pet Hair Treatment", price: 30 },
];

const TIMES = ["8:00 AM", "10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"];

// Build next-14 days
function buildDays() {
  const out = [];
  const now = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() + i);
    out.push({
      key: d.toISOString().slice(0, 10),
      dow: d.toLocaleDateString("en-US", { weekday: "short" }),
      dnum: d.getDate(),
      mon: d.toLocaleDateString("en-US", { month: "short" }),
      full: d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    });
  }
  return out;
}

function calcPrice(state) {
  const svc = SVC_TYPES.find((s) => s.id === state.service);
  const size = SIZES.find((s) => s.id === state.size);
  if (!svc || !size) return null;
  const base = Math.round(svc.base * size.mult);
  const extrasTotal = state.extras.reduce((sum, id) => {
    const e = EXTRAS.find((x) => x.id === id);
    return sum + (e ? e.price : 0);
  }, 0);
  return { base, extrasTotal, total: base + extrasTotal };
}

function ProgressBar({ step, steps }) {
  return (
    <div className="tsc-progress">
      {steps.map((label, i) => (
        <React.Fragment key={i}>
          <div className={
            "tsc-progress-step" +
            (i < step ? " done" : "") +
            (i === step ? " active" : "")
          }>
            <span className="dot">{i < step ? <IconCheck size={14}/> : i + 1}</span>
            <span className="lbl">{label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={"bar tsc-progress-step " + (i < step ? "done" : "")}
                 style={{ flex: 1, height: 0 }}>
              <div className="bar" style={{
                flex: 1, height: 2,
                background: i < step ? "var(--tsc-teal)" : "var(--tsc-border-soft)",
                borderRadius: 2, marginInline: 8,
              }}/>
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function QuoteSummary({ state, showPrice = true }) {
  const days = buildDays();
  const svc = SVC_TYPES.find((s) => s.id === state.service);
  const size = SIZES.find((s) => s.id === state.size);
  const day = state.date ? days.find((d) => d.key === state.date) : null;
  const price = calcPrice(state);

  return (
    <div className="tsc-summary">
      <h4>Your quote</h4>
      <div className="tsc-summary-row">
        <span className="k">Service</span>
        <span className={"v" + (svc ? "" : " empty")}>{svc ? svc.name : "Not selected"}</span>
      </div>
      <div className="tsc-summary-row">
        <span className="k">Home size</span>
        <span className={"v" + (size ? "" : " empty")}>{size ? size.name : "Not selected"}</span>
      </div>
      <div className="tsc-summary-row">
        <span className="k">Extras</span>
        <span className={"v" + (state.extras.length ? "" : " empty")}>
          {state.extras.length ? `${state.extras.length} selected` : "None"}
        </span>
      </div>
      <div className="tsc-summary-row">
        <span className="k">When</span>
        <span className={"v" + (day && state.time ? "" : " empty")}>
          {day && state.time ? `${day.dow} ${day.dnum} ${day.mon} · ${state.time}` : "Not selected"}
        </span>
      </div>

      {showPrice && (
        <div className="tsc-summary-total">
          <div>
            <div className="lbl">Estimated total</div>
            {price && state.extras.length > 0 && (
              <div style={{ fontSize: 12, color: "color-mix(in oklab, var(--tsc-white) 55%, transparent)", marginTop: 4 }}>
                ${price.base} base + ${price.extrasTotal} extras
              </div>
            )}
          </div>
          <div className="amt">
            {price ? <React.Fragment>$<span className="teal">{price.total}</span></React.Fragment> : "—"}
          </div>
        </div>
      )}

      <ul className="tsc-tsig">
        <li>
          <IconShield size={20} />
          <span><b>Fully insured & bonded</b>Every cleaner covered up to $2M</span>
        </li>
        <li>
          <IconBadge size={20} />
          <span><b>Background-checked</b>Vetted in-person · no contractors</span>
        </li>
        <li>
          <IconHeart size={20} />
          <span><b>100% sparkle guarantee</b>Not happy? We re-clean within 24h</span>
        </li>
      </ul>
    </div>
  );
}

function QuotePage({ navigate, t }) {
  const STEPS = ["Service", "Size", "Extras", "When", "You"];
  const [step, setStep] = React.useState(0);
  const [submitted, setSubmitted] = React.useState(false);
  const [state, setState] = React.useState({
    service: "",
    size: "",
    extras: [],
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = React.useState({});

  const days = React.useMemo(buildDays, []);

  const set = (patch) => setState((s) => ({ ...s, ...patch }));
  const toggleExtra = (id) => setState((s) => ({
    ...s,
    extras: s.extras.includes(id) ? s.extras.filter((x) => x !== id) : [...s.extras, id],
  }));

  const canAdvance = () => {
    if (step === 0) return !!state.service;
    if (step === 1) return !!state.size;
    if (step === 2) return true;
    if (step === 3) return !!state.date && !!state.time;
    return true;
  };

  const validateContact = () => {
    const e = {};
    if (!state.name.trim()) e.name = "Please enter your name";
    if (!state.email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) e.email = "That email looks off";
    if (!state.phone.trim()) e.phone = "Please enter your phone";
    else if (state.phone.replace(/\D/g, "").length < 10) e.phone = "Looks too short";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 4) {
      if (validateContact()) setSubmitted(true);
      return;
    }
    if (canAdvance()) setStep((s) => s + 1);
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, submitted]);

  if (submitted) {
    const price = calcPrice(state);
    return (
      <div className="tsc-page">
        <section className="tsc-section">
          <div className="tsc-container" style={{ maxWidth: 720 }}>
            <div className="tsc-form-main">
              <div className="tsc-success">
                <div className="tsc-success-circle">
                  <IconCheck size={42} strokeWidth={2.2}/>
                </div>
                <h2>Quote sent — check your inbox.</h2>
                <p>
                  We're putting together your detailed quote and sending it
                  to <b style={{ color: "var(--tsc-ink)" }}>{state.email}</b> right now.
                  You'll get an SMS confirmation in a minute or two.
                </p>
                <div style={{
                  background: "var(--tsc-teal-mist)",
                  borderRadius: 16,
                  padding: "20px 24px",
                  display: "inline-flex",
                  alignItems: "center", gap: 16,
                  margin: "0 auto 28px",
                }}>
                  <span style={{ fontSize: 13, color: "var(--tsc-slate-2)" }}>Estimated total</span>
                  <span style={{
                    fontFamily: "var(--tsc-font-display)", fontSize: 32, fontWeight: 600,
                    color: "var(--tsc-ink)", letterSpacing: "-0.02em",
                  }}>
                    ${price ? price.total : "—"}
                  </span>
                </div>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                  <button className="tsc-btn tsc-btn-teal tsc-btn-lg" onClick={() => navigate("booking")}>
                    Book this clean now <IconArrowRight size={18}/>
                  </button>
                  <button className="tsc-btn tsc-btn-ghost" onClick={() => navigate("home")}>
                    Back to home
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="tsc-page">
      <section className="tsc-section">
        <div className="tsc-container">
          <div style={{ maxWidth: 720, marginBottom: 36 }}>
            <span className="tsc-eyebrow">Free · No obligation</span>
            <h1 className="tsc-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 10 }}>
              Get your instant quote <span style={{ color: "var(--tsc-teal-deep)", fontStyle: "italic", fontWeight: 500 }}>in 60 seconds.</span>
            </h1>
            <p className="tsc-lead" style={{ marginTop: 12, maxWidth: 580 }}>
              No phone tag, no callback windows. Answer five quick questions
              and we'll text and email your quote in minutes.
            </p>
          </div>

          <div className="tsc-form-shell">
            <div className="tsc-form-main">
              <ProgressBar step={step} steps={STEPS} />

              {/* STEP 1: Service */}
              {step === 0 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">What kind of clean do you need?</h2>
                  <p className="tsc-step-sub">Don't worry — you can change this later.</p>
                  <div className="tsc-choices">
                    {SVC_TYPES.map((s) => {
                      const Icon = window[s.icon];
                      return (
                        <button key={s.id}
                          className={"tsc-choice" + (state.service === s.id ? " selected" : "")}
                          onClick={() => set({ service: s.id })}
                        >
                          <span className="icw"><Icon size={22}/></span>
                          <span className="ctext">
                            <span className="cname">{s.name}</span>
                            <span className="cdesc">{s.desc}</span>
                          </span>
                          {state.service === s.id && (
                            <span style={{ marginLeft: "auto", color: "var(--tsc-teal)" }}>
                              <IconCheck size={20} strokeWidth={2.4}/>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2: Size */}
              {step === 1 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">How big is your space?</h2>
                  <p className="tsc-step-sub">A rough estimate is fine.</p>
                  <div className="tsc-grid-pick">
                    {SIZES.map((s) => (
                      <button key={s.id}
                        className={"tsc-pick" + (state.size === s.id ? " selected" : "")}
                        onClick={() => set({ size: s.id })}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 11l9-7 9 7"/>
                          <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/>
                        </svg>
                        <span className="pname">{s.name}</span>
                        <span className="psub">{s.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Extras */}
              {step === 2 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">Anything extra?</h2>
                  <p className="tsc-step-sub">Pick as many or as few as you like — totally optional.</p>
                  <div className="tsc-extras">
                    {EXTRAS.map((e) => {
                      const selected = state.extras.includes(e.id);
                      return (
                        <button key={e.id}
                          className={"tsc-extra" + (selected ? " selected" : "")}
                          onClick={() => toggleExtra(e.id)}
                        >
                          <span className="cbx">{selected && <IconCheck size={14} strokeWidth={2.6}/>}</span>
                          <span className="ename">{e.name}</span>
                          <span className="eprice">+${e.price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: Date + Time */}
              {step === 3 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">When works best?</h2>
                  <p className="tsc-step-sub">Pick a day and a window. We'll confirm exact arrival the morning of.</p>

                  <label className="tsc-label">Date</label>
                  <div className="tsc-daterow">
                    {days.map((d) => (
                      <button key={d.key}
                        className={"tsc-day" + (state.date === d.key ? " selected" : "")}
                        onClick={() => set({ date: d.key })}
                      >
                        <span className="dow">{d.dow}</span>
                        <span className="dnum">{d.dnum}</span>
                        <span className="mon">{d.mon}</span>
                      </button>
                    ))}
                  </div>

                  <label className="tsc-label" style={{ marginTop: 26 }}>Arrival window</label>
                  <div className="tsc-timerow">
                    {TIMES.map((tm) => (
                      <button key={tm}
                        className={"tsc-time" + (state.time === tm ? " selected" : "")}
                        onClick={() => set({ time: tm })}
                      >
                        {tm}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: Contact */}
              {step === 4 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">Where do we send your quote?</h2>
                  <p className="tsc-step-sub">We'll send it by email and text within minutes.</p>

                  <div style={{ display: "grid", gap: 18 }}>
                    <div>
                      <label className="tsc-label">Your name</label>
                      <input
                        className={"tsc-input" + (errors.name ? " err" : "")}
                        placeholder="Jamie Park"
                        value={state.name}
                        onChange={(e) => set({ name: e.target.value })}
                      />
                      {errors.name && <div className="tsc-err"><IconCheck size={12}/> {errors.name}</div>}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div>
                        <label className="tsc-label">Email</label>
                        <input
                          className={"tsc-input" + (errors.email ? " err" : "")}
                          placeholder="you@email.com"
                          value={state.email}
                          onChange={(e) => set({ email: e.target.value })}
                        />
                        {errors.email && <div className="tsc-err"><IconCheck size={12}/> {errors.email}</div>}
                      </div>
                      <div>
                        <label className="tsc-label">Phone</label>
                        <input
                          className={"tsc-input" + (errors.phone ? " err" : "")}
                          placeholder="(416) 555-0142"
                          value={state.phone}
                          onChange={(e) => set({ phone: e.target.value })}
                        />
                        {errors.phone && <div className="tsc-err"><IconCheck size={12}/> {errors.phone}</div>}
                      </div>
                    </div>
                    <p className="tsc-help" style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
                      <IconLock size={14}/>
                      Your info is private. We never share or sell it.
                    </p>
                  </div>
                </div>
              )}

              <div className="tsc-form-actions">
                <button
                  className="tsc-btn tsc-btn-ghost"
                  onClick={back}
                  disabled={step === 0}
                  style={step === 0 ? { opacity: 0.4, pointerEvents: "none" } : {}}
                >
                  <IconArrowLeft size={16}/> Back
                </button>
                <button
                  className={"tsc-btn tsc-btn-primary" + (canAdvance() ? "" : " disabled")}
                  onClick={next}
                  disabled={!canAdvance()}
                  style={canAdvance() ? {} : { opacity: 0.4, pointerEvents: "none" }}
                >
                  {step === 4 ? "Send my quote" : "Continue"} <IconArrowRight size={16}/>
                </button>
              </div>
            </div>

            <aside className="tsc-form-side">
              <QuoteSummary state={state} showPrice={true} />
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { QuotePage, SVC_TYPES, SIZES, EXTRAS, TIMES, buildDays, calcPrice, ProgressBar, QuoteSummary });
