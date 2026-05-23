// booking.jsx — Booking form (5 steps + payment confirmation, no price)

function BookingPage({ navigate }) {
  const STEPS = ["Service", "Size", "Extras", "When", "Payment"];
  const [step, setStep] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const [state, setState] = React.useState({
    service: "",
    size: "",
    extras: [],
    date: "",
    time: "",
    name: "",
    email: "",
    phone: "",
    address: "",
    unit: "",
    notes: "",
    cardName: "",
    cardNum: "",
    cardExp: "",
    cardCvc: "",
  });
  const [errors, setErrors] = React.useState({});
  const [processing, setProcessing] = React.useState(false);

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

  const validatePayment = () => {
    const e = {};
    if (!state.name.trim()) e.name = "Name required";
    if (!state.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) e.email = "Valid email required";
    if (!state.phone.trim() || state.phone.replace(/\D/g,"").length < 10) e.phone = "Valid phone required";
    if (!state.address.trim()) e.address = "Address required";
    if (!state.cardName.trim()) e.cardName = "Card name required";
    if (state.cardNum.replace(/\s/g,"").length < 14) e.cardNum = "Card number looks off";
    if (!/^\d{2}\/\d{2}$/.test(state.cardExp)) e.cardExp = "MM/YY";
    if (state.cardCvc.length < 3) e.cardCvc = "3+ digits";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 4) {
      if (validatePayment()) {
        setProcessing(true);
        setTimeout(() => { setProcessing(false); setDone(true); }, 1300);
      }
      return;
    }
    if (canAdvance()) setStep((s) => s + 1);
  };
  const back = () => setStep((s) => Math.max(0, s - 1));

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, done]);

  if (done) {
    const svc = SVC_TYPES.find((s) => s.id === state.service);
    const size = SIZES.find((s) => s.id === state.size);
    const day = state.date ? days.find((d) => d.key === state.date) : null;
    const conf = "TSC-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    return (
      <div className="tsc-page">
        <section className="tsc-section">
          <div className="tsc-container" style={{ maxWidth: 720 }}>
            <div className="tsc-form-main">
              <div className="tsc-success">
                <div className="tsc-success-circle">
                  <IconCheck size={42} strokeWidth={2.4}/>
                </div>
                <h2>You're booked. Take a breath.</h2>
                <p>
                  Confirmation sent to <b style={{ color: "var(--tsc-ink)" }}>{state.email}</b>.
                  Your cleaner will text you the morning of with an exact arrival time.
                </p>

                <div style={{
                  background: "var(--tsc-soft)",
                  border: "1px solid var(--tsc-border-soft)",
                  borderRadius: 16,
                  padding: 24,
                  textAlign: "left",
                  margin: "0 auto 28px",
                  maxWidth: 520,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid var(--tsc-border-soft)" }}>
                    <div>
                      <div style={{ fontSize: 12, color: "var(--tsc-slate)", fontWeight: 500 }}>Confirmation</div>
                      <div style={{ fontFamily: "var(--tsc-font-display)", fontSize: 18, fontWeight: 600 }}>#{conf}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 12, color: "var(--tsc-slate)", fontWeight: 500 }}>Status</div>
                      <span className="tsc-chip" style={{ marginTop: 2 }}><IconCheck size={12}/> Confirmed</span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: 8, fontSize: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "var(--tsc-slate)" }}>Service</span>
                      <b>{svc?.name}</b>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "var(--tsc-slate)" }}>Size</span>
                      <b>{size?.name}</b>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "var(--tsc-slate)" }}>When</span>
                      <b>{day?.full} · {state.time}</b>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ color: "var(--tsc-slate)" }}>Address</span>
                      <b style={{ textAlign: "right", maxWidth: "60%" }}>{state.address}{state.unit ? `, ${state.unit}` : ""}</b>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                  <button className="tsc-btn tsc-btn-primary" onClick={() => navigate("home")}>
                    Back to home
                  </button>
                  <button className="tsc-btn tsc-btn-ghost" onClick={() => navigate("contact")}>
                    Need to add a note? Message us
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
          <div style={{ maxWidth: 760, marginBottom: 36 }}>
            <span className="tsc-eyebrow">Step {step + 1} of {STEPS.length}</span>
            <h1 className="tsc-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 10 }}>
              Book your clean in <span style={{ color: "var(--tsc-teal-deep)", fontStyle: "italic", fontWeight: 500 }}>under 2 minutes.</span>
            </h1>
            <p className="tsc-lead" style={{ marginTop: 12, maxWidth: 580 }}>
              No phone calls. No back-and-forth. Just pick what you need, confirm, and go enjoy your day.
            </p>
          </div>

          <div className="tsc-form-shell">
            <div className="tsc-form-main">
              <ProgressBar step={step} steps={STEPS} />

              {/* STEP 1: Service */}
              {step === 0 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">What kind of clean?</h2>
                  <p className="tsc-step-sub">Pick one.</p>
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
                  <h2 className="tsc-step-title">How big is your place?</h2>
                  <p className="tsc-step-sub">Pick the option that fits closest.</p>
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
                  <h2 className="tsc-step-title">Any extras?</h2>
                  <p className="tsc-step-sub">Optional. Skip the step if you don't need any.</p>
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
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: When */}
              {step === 3 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">When should we come?</h2>
                  <p className="tsc-step-sub">Pick a day and an arrival window.</p>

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

              {/* STEP 5: Payment + contact */}
              {step === 4 && (
                <div className="tsc-page">
                  <h2 className="tsc-step-title">Almost there.</h2>
                  <p className="tsc-step-sub">We'll only charge your card after the clean is complete.</p>

                  <div style={{ display: "grid", gap: 18 }}>
                    <div>
                      <label className="tsc-label">Your name</label>
                      <input className={"tsc-input" + (errors.name ? " err" : "")}
                        placeholder="Jamie Park" value={state.name}
                        onChange={(e) => set({ name: e.target.value })}/>
                      {errors.name && <div className="tsc-err">{errors.name}</div>}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div>
                        <label className="tsc-label">Email</label>
                        <input className={"tsc-input" + (errors.email ? " err" : "")}
                          placeholder="you@email.com" value={state.email}
                          onChange={(e) => set({ email: e.target.value })}/>
                        {errors.email && <div className="tsc-err">{errors.email}</div>}
                      </div>
                      <div>
                        <label className="tsc-label">Phone</label>
                        <input className={"tsc-input" + (errors.phone ? " err" : "")}
                          placeholder="(416) 555-0142" value={state.phone}
                          onChange={(e) => set({ phone: e.target.value })}/>
                        {errors.phone && <div className="tsc-err">{errors.phone}</div>}
                      </div>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
                      <div>
                        <label className="tsc-label">Street address</label>
                        <input className={"tsc-input" + (errors.address ? " err" : "")}
                          placeholder="142 King Street West" value={state.address}
                          onChange={(e) => set({ address: e.target.value })}/>
                        {errors.address && <div className="tsc-err">{errors.address}</div>}
                      </div>
                      <div>
                        <label className="tsc-label">Unit / Apt <span style={{ color: "var(--tsc-slate)", fontWeight: 400 }}>(optional)</span></label>
                        <input className="tsc-input" placeholder="304"
                          value={state.unit}
                          onChange={(e) => set({ unit: e.target.value })}/>
                      </div>
                    </div>
                    <div>
                      <label className="tsc-label">Notes for your cleaner <span style={{ color: "var(--tsc-slate)", fontWeight: 400 }}>(optional)</span></label>
                      <textarea className="tsc-textarea" style={{ minHeight: 86 }}
                        placeholder="Lockbox code, pets, places to focus on…"
                        value={state.notes}
                        onChange={(e) => set({ notes: e.target.value })}/>
                    </div>

                    <div style={{
                      borderTop: "1px solid var(--tsc-border-soft)", paddingTop: 24, marginTop: 4,
                      display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between", flexWrap: "wrap",
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <IconLock size={18} style={{ color: "var(--tsc-teal-deep)" }}/>
                        <span style={{ fontFamily: "var(--tsc-font-display)", fontSize: 18, fontWeight: 600 }}>Secure payment</span>
                      </div>
                      <span style={{ fontSize: 12.5, color: "var(--tsc-slate)" }}>
                        256-bit SSL · Powered by Stripe
                      </span>
                    </div>

                    <div>
                      <label className="tsc-label">Name on card</label>
                      <input className={"tsc-input" + (errors.cardName ? " err" : "")}
                        placeholder="Jamie Park" value={state.cardName}
                        onChange={(e) => set({ cardName: e.target.value })}/>
                      {errors.cardName && <div className="tsc-err">{errors.cardName}</div>}
                    </div>
                    <div>
                      <label className="tsc-label">Card number</label>
                      <div style={{ position: "relative" }}>
                        <input className={"tsc-input" + (errors.cardNum ? " err" : "")}
                          placeholder="1234 1234 1234 1234"
                          value={state.cardNum}
                          maxLength={19}
                          onChange={(e) => {
                            const v = e.target.value.replace(/\D/g,"").slice(0,16).replace(/(\d{4})(?=\d)/g, "$1 ");
                            set({ cardNum: v });
                          }}
                          style={{ paddingRight: 56 }}
                        />
                        <IconCard size={20} style={{ position: "absolute", right: 18, top: "50%", transform: "translateY(-50%)", color: "var(--tsc-slate)" }}/>
                      </div>
                      {errors.cardNum && <div className="tsc-err">{errors.cardNum}</div>}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div>
                        <label className="tsc-label">Expiry</label>
                        <input className={"tsc-input" + (errors.cardExp ? " err" : "")}
                          placeholder="MM/YY"
                          maxLength={5}
                          value={state.cardExp}
                          onChange={(e) => {
                            let v = e.target.value.replace(/\D/g, "").slice(0,4);
                            if (v.length >= 3) v = v.slice(0,2) + "/" + v.slice(2);
                            set({ cardExp: v });
                          }}
                        />
                        {errors.cardExp && <div className="tsc-err">{errors.cardExp}</div>}
                      </div>
                      <div>
                        <label className="tsc-label">CVC</label>
                        <input className={"tsc-input" + (errors.cardCvc ? " err" : "")}
                          placeholder="123" maxLength={4}
                          value={state.cardCvc}
                          onChange={(e) => set({ cardCvc: e.target.value.replace(/\D/g, "") })}/>
                        {errors.cardCvc && <div className="tsc-err">{errors.cardCvc}</div>}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="tsc-form-actions">
                <button
                  className="tsc-btn tsc-btn-ghost"
                  onClick={back}
                  disabled={step === 0 || processing}
                  style={(step === 0 || processing) ? { opacity: 0.4, pointerEvents: "none" } : {}}
                >
                  <IconArrowLeft size={16}/> Back
                </button>
                <button
                  className="tsc-btn tsc-btn-primary"
                  onClick={next}
                  disabled={!canAdvance() || processing}
                  style={(!canAdvance() || processing) ? { opacity: 0.55, pointerEvents: "none" } : {}}
                >
                  {processing ? (
                    <React.Fragment>
                      <span style={{
                        width: 14, height: 14, borderRadius: "50%",
                        border: "2px solid currentColor", borderTopColor: "transparent",
                        animation: "spin .8s linear infinite", display: "inline-block",
                      }}/>
                      Processing…
                    </React.Fragment>
                  ) : step === 4 ? (
                    <React.Fragment>Confirm booking <IconCheck size={16} strokeWidth={2.4}/></React.Fragment>
                  ) : (
                    <React.Fragment>Continue <IconArrowRight size={16}/></React.Fragment>
                  )}
                </button>
              </div>
            </div>

            {/* Side: summary WITHOUT price */}
            <aside className="tsc-form-side">
              <QuoteSummary state={state} showPrice={false} />
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

Object.assign(window, { BookingPage });
