// contact.jsx — Contact page with form, info, map, response promise

function ContactPage({ navigate }) {
  const [state, setState] = React.useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = React.useState({});
  const [sent, setSent] = React.useState(false);

  const set = (patch) => setState((s) => ({ ...s, ...patch }));

  const validate = () => {
    const e = {};
    if (!state.name.trim()) e.name = "Please enter your name";
    if (!state.email.trim()) e.email = "Please enter your email";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) e.email = "That email looks off";
    if (!state.message.trim()) e.message = "Tell us how we can help";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (validate()) setSent(true);
  };

  return (
    <div className="tsc-page">
      <section className="tsc-section">
        <div className="tsc-container">
          <div style={{ maxWidth: 720, marginBottom: 40 }}>
            <span className="tsc-eyebrow">Talk to a real human</span>
            <h1 className="tsc-display" style={{ fontSize: "clamp(36px, 5vw, 56px)", marginTop: 10 }}>
              We're here <span style={{ color: "var(--tsc-teal-deep)", fontStyle: "italic", fontWeight: 500 }}>7 days a week.</span>
            </h1>
            <p className="tsc-lead" style={{ marginTop: 12, maxWidth: 560 }}>
              Have a question, a special request, or just want to chat about
              what's possible? Drop us a line — we reply within an hour during business hours.
            </p>
          </div>

          <div className="tsc-quick-reply">
            <div className="pulse"></div>
            <span style={{ fontSize: 14.5 }}>
              <b style={{ color: "var(--tsc-teal)", fontWeight: 700 }}>Avg. reply time today:</b> 12 minutes
            </span>
            <span style={{ marginLeft: "auto", fontSize: 13, color: "color-mix(in oklab, var(--tsc-white) 60%, transparent)" }}>
              Live · {new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
            </span>
          </div>

          <div className="tsc-contact-grid">
            {/* Form */}
            <div className="tsc-form-main" style={{ padding: "clamp(28px, 3vw, 40px)" }}>
              {sent ? (
                <div className="tsc-success" style={{ padding: "32px 12px" }}>
                  <div className="tsc-success-circle">
                    <IconSend size={36} />
                  </div>
                  <h2>Message received.</h2>
                  <p>
                    Thanks {state.name.split(" ")[0]} — we'll be in touch within
                    the hour at <b style={{ color: "var(--tsc-ink)" }}>{state.email}</b>.
                  </p>
                  <button className="tsc-btn tsc-btn-ghost" onClick={() => navigate("home")}>
                    Back to home
                  </button>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <h2 className="tsc-step-title" style={{ marginBottom: 6 }}>Send us a message</h2>
                  <p className="tsc-step-sub">Or just say hi.</p>

                  <div style={{ display: "grid", gap: 18 }}>
                    <div>
                      <label className="tsc-label">Your name</label>
                      <input
                        className={"tsc-input" + (errors.name ? " err" : "")}
                        placeholder="Jamie Park"
                        value={state.name}
                        onChange={(e) => set({ name: e.target.value })}
                      />
                      {errors.name && <div className="tsc-err">{errors.name}</div>}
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
                        {errors.email && <div className="tsc-err">{errors.email}</div>}
                      </div>
                      <div>
                        <label className="tsc-label">Phone <span style={{ color: "var(--tsc-slate)", fontWeight: 400 }}>(optional)</span></label>
                        <input
                          className="tsc-input"
                          placeholder="(416) 555-0142"
                          value={state.phone}
                          onChange={(e) => set({ phone: e.target.value })}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="tsc-label">How can we help?</label>
                      <textarea
                        className={"tsc-textarea" + (errors.message ? " err" : "")}
                        placeholder="Tell us a bit about your space, what you'd like cleaned, or anything else on your mind…"
                        value={state.message}
                        onChange={(e) => set({ message: e.target.value })}
                      />
                      {errors.message && <div className="tsc-err">{errors.message}</div>}
                    </div>

                    <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8, flexWrap: "wrap" }}>
                      <button type="submit" className="tsc-btn tsc-btn-primary tsc-btn-lg">
                        Send message <IconSend size={16}/>
                      </button>
                      <span style={{ color: "var(--tsc-slate)", fontSize: 13.5, display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <IconLock size={14}/> We never share your info.
                      </span>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Info column */}
            <div className="tsc-contact-info">
              <div className="tsc-info-card">
                <span className="icw"><IconPhone size={22}/></span>
                <div>
                  <div className="lab">Call us</div>
                  <div className="val">(416) 555-0142</div>
                </div>
              </div>
              <div className="tsc-info-card">
                <span className="icw"><IconMail size={22}/></span>
                <div>
                  <div className="lab">Email</div>
                  <div className="val">hello@torontoshine.ca</div>
                </div>
              </div>
              <div className="tsc-info-card">
                <span className="icw"><IconClock size={22}/></span>
                <div>
                  <div className="lab">Hours</div>
                  <div className="val">Mon–Sun · 8am–8pm</div>
                </div>
              </div>
              <div className="tsc-info-card">
                <span className="icw"><IconMapPin size={22}/></span>
                <div>
                  <div className="lab">Service area</div>
                  <div className="val">Greater Toronto Area</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                {["Instagram", "Facebook", "TikTok"].map((s) => (
                  <a key={s} href="#" onClick={(e) => e.preventDefault()}
                     style={{
                       flex: 1, textAlign: "center", padding: "12px 8px",
                       background: "var(--tsc-white)", border: "1px solid var(--tsc-border-soft)",
                       borderRadius: 12, fontSize: 13, fontWeight: 600, color: "var(--tsc-ink)",
                     }}>
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div style={{ marginTop: 40 }}>
            <div className="tsc-map">
              <FauxMap />
              <div style={{
                position: "absolute", left: 24, bottom: 24,
                background: "var(--tsc-white)", borderRadius: 14,
                padding: "16px 20px", display: "flex", alignItems: "center", gap: 14,
                boxShadow: "var(--tsc-shadow-lg)",
                border: "1px solid var(--tsc-border-soft)",
              }}>
                <div style={{
                  width: 42, height: 42, borderRadius: 12,
                  background: "var(--tsc-ink)", color: "var(--tsc-teal)",
                  display: "grid", placeItems: "center",
                }}>
                  <IconMapPin size={20}/>
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--tsc-slate)", fontWeight: 500 }}>Headquarters</div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>
                    142 King Street West · Toronto, ON
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { ContactPage });
