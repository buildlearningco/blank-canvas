// The Aerythm website: one long page. Edit the text right here.
// Placeholders to fill in are written in [square brackets]; grey dashed boxes (className="placeholder")
// are waiting for a photo, chart or the video. Images live in public/images/.
export function AerythmSite() {
  return (
<div style={{ background: "#FFFFFF", color: "#16181D", fontFamily: "'Atkinson Hyperlegible Next', system-ui, sans-serif", fontSize: "17px", lineHeight: "1.55", minWidth: "0" }}>

{/* NAV */}
<header style={{ borderBottom: "1px solid #D9D2C3", background: "#FFFFFF" }}>
<nav style={{ maxWidth: "1200px", margin: "0 auto", padding: "18px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px 32px" }} aria-label="Main">
<a href="#top" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", color: "#16181D", marginRight: "auto" }}>
<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="13" fill="#1C2950" /><path d="M8 17c2-6 4-6 6 0s4 6 6 0" fill="none" stroke="#F4F0E7" strokeWidth="2" strokeLinecap="round" /></svg>
<span className="serif" style={{ fontSize: "24px" }}>Aerythm</span>
</a>
<div style={{ display: "flex", flexWrap: "wrap", gap: "6px 26px", fontSize: "15px" }}>
<a href="#problem" style={{ textDecoration: "none", color: "#4A4F59" }}>Problem</a>
<a href="#experiment" style={{ textDecoration: "none", color: "#4A4F59" }}>The app</a>
<a href="#cap" style={{ textDecoration: "none", color: "#4A4F59" }}>The cap</a>
<a href="#evidence" style={{ textDecoration: "none", color: "#4A4F59" }}>Evidence</a>
<a href="#impact" style={{ textDecoration: "none", color: "#4A4F59" }}>Impact</a>
<a href="#team" style={{ textDecoration: "none", color: "#4A4F59" }}>Team</a>
</div>
<a href="#video" style={{ textDecoration: "none", background: "#1C2950", color: "#F4F0E7", padding: "12px 20px", borderRadius: "999px", fontWeight: "600", fontSize: "15px", minHeight: "20px" }}>Watch the video</a>
</nav>
</header>

{/* HERO */}
<section id="top" style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 32px 72px", display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "center" }}>
<div style={{ flex: "1 1 480px", minWidth: "0" }}>
<div className="mono" style={{ display: "inline-block", border: "1px solid #16181D", borderRadius: "999px", padding: "5px 14px", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>Conrad Challenge 2026–27 · Health &amp; Nutrition</div>
<h1 className="serif" style={{ fontSize: "84px", lineHeight: "1.02", margin: "28px 0 0" }}>Know when you took it.</h1>
<p style={{ fontSize: "22px", lineHeight: "1.45", color: "#4A4F59", margin: "24px 0 0", maxWidth: "560px" }}>Aerythm helps teenagers with asthma, their parents and their doctors know when an inhaler was actually used. Today it’s a sticker and a free app. Next, a cap that records every press by itself.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "36px" }}>
<a href="#video" style={{ textDecoration: "none", background: "#1C2950", color: "#F4F0E7", padding: "15px 26px", borderRadius: "999px", fontWeight: "600" }}>Watch our 4-minute video</a>
<a href="#cap" style={{ textDecoration: "none", border: "1px solid #1C2950", color: "#1C2950", padding: "14px 26px", borderRadius: "999px", fontWeight: "600" }}>See the Aerythm Cap</a>
</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "32px 0 0" }}>Ming &amp; Stanley · UWCSEA East · Singapore</p>
</div>
<div style={{ flex: "1 1 460px", minWidth: "0", display: "flex", justifyContent: "center" }}>
<img src="/images/hero-inhaler-phone.png" alt="An inhaler with a round Aerythm sticker beside a phone showing the Aerythm Today screen" style={{ width: "100%", maxWidth: "560px", height: "auto", display: "block" }} />
</div>
</section>

{/* MOMENT */}
<section style={{ background: "#1C2950", color: "#F4F0E7" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 32px", display: "flex", flexWrap: "wrap", gap: "40px 64px", alignItems: "center" }}>
<p className="serif" style={{ flex: "1 1 520px", fontSize: "44px", lineHeight: "1.15", margin: "0" }}>Every morning, a teen with asthma asks: <em>did I take my inhaler today?</em></p>
<div style={{ flex: "1 1 360px", display: "flex", gap: "36px", alignItems: "center" }}>
<div>
<div className="serif" style={{ fontSize: "96px", lineHeight: "1" }}>1 in 5</div>
<div style={{ fontSize: "17px", marginTop: "8px" }}>children in Singapore have asthma</div>
<div className="mono" style={{ fontSize: "12px", color: "#B9C0D6", marginTop: "10px" }}>Source: HealthHub, Ministry of Health Singapore</div>
</div>
</div>
</div>
</section>

{/* PROBLEM */}
<section id="problem" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 32px 40px" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>01 · THE PROBLEM</div>
<h2 className="serif" style={{ fontSize: "52px", lineHeight: "1.08", margin: "14px 0 0", maxWidth: "820px" }}>Between check-ups, nobody knows how the inhalers were really used.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginTop: "48px" }}>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "16px", padding: "32px" }}>
<div style={{ fontSize: "15px", color: "#4A4F59" }}>Daily preventer doses taken</div>
<div style={{ display: "flex", gap: "32px", marginTop: "18px", alignItems: "flex-end" }}>
<div><div className="serif" style={{ fontSize: "64px", lineHeight: "1", color: "#16181D" }}>97%</div><div style={{ fontSize: "14px", color: "#4A4F59", marginTop: "6px" }}>what people said</div></div>
<div><div className="serif" style={{ fontSize: "64px", lineHeight: "1", color: "#EE5A24" }}>75%</div><div style={{ fontSize: "14px", color: "#4A4F59", marginTop: "6px" }}>what a monitor recorded</div></div>
</div>
<div className="mono" style={{ fontSize: "12px", color: "#6A6F78", marginTop: "22px" }}>100 US adults with uncontrolled asthma · J Asthma, 2022</div>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "16px", padding: "32px" }}>
<div className="serif" style={{ fontSize: "64px", lineHeight: "1", color: "#1C2950" }}>23%</div>
<p style={{ margin: "14px 0 0" }}>of adults with asthma at Singapore polyclinics collected their preventer fully and on time.</p>
<div className="mono" style={{ fontSize: "12px", color: "#6A6F78", marginTop: "22px" }}>Koh et al., Front Pharmacol, 2025</div>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "16px", padding: "32px" }}>
<div style={{ fontSize: "15px", color: "#4A4F59" }}>Two inhalers, two jobs</div>
<p style={{ margin: "14px 0 0" }}><strong>Preventer:</strong> taken every day, even when you feel fine.</p>
<p style={{ margin: "10px 0 0" }}><strong>Reliever:</strong> quick relief when symptoms hit.</p>
<p style={{ margin: "10px 0 0", color: "#4A4F59" }}>Memory is unreliable, and nobody keeps count of either.</p>
</div>
</div>
</section>

{/* WHAT WORKS + GAP */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 32px 40px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
<div style={{ flex: "1 1 520px", minWidth: "0" }}>
<h3 className="serif" style={{ fontSize: "36px", lineHeight: "1.15", margin: "0" }}>Reminders work, when something knows a dose was missed.</h3>
<div style={{ marginTop: "28px", display: "flex", flexDirection: "column", gap: "22px" }}>
<div>
<div style={{ fontSize: "15px", color: "#4A4F59" }}>Children, 6–15 · Chan et al., 2015</div>
<div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "8px" }}><div style={{ height: "14px", width: "30%", background: "#CFC7B6", borderRadius: "7px" }}></div><span className="mono" style={{ fontSize: "14px" }}>30%</span></div>
<div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "6px" }}><div style={{ height: "14px", width: "84%", background: "#1C2950", borderRadius: "7px" }}></div><span className="mono" style={{ fontSize: "14px" }}>84%</span></div>
</div>
<div>
<div style={{ fontSize: "15px", color: "#4A4F59" }}>Ages 14–65, primary care · Foster et al., 2014</div>
<div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "8px" }}><div style={{ height: "14px", width: "46%", background: "#CFC7B6", borderRadius: "7px" }}></div><span className="mono" style={{ fontSize: "14px" }}>46%</span></div>
<div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "6px" }}><div style={{ height: "14px", width: "73%", background: "#1C2950", borderRadius: "7px" }}></div><span className="mono" style={{ fontSize: "14px" }}>73%</span></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "20px", fontSize: "14px", color: "#4A4F59" }}>
<span style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#CFC7B6" }}></span>without reminders</span>
<span style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#1C2950" }}></span>with reminders from an inhaler sensor</span>
</div>
</div>
</div>
<div style={{ flex: "1 1 420px", minWidth: "0", background: "#E9E2D3", borderRadius: "16px", padding: "36px" }}>
<h3 className="serif" style={{ fontSize: "32px", lineHeight: "1.15", margin: "0" }}>Today’s trackers cost SGD 85–130 and only fit certain inhalers.</h3>
<p style={{ margin: "16px 0 0", color: "#33363D" }}>Free apps exist, but you type in every dose yourself, so most teens stop. We’re aiming for the space in between: low cost, and very little effort.</p>
<div className="mono" style={{ fontSize: "12px", color: "#5A5F68", marginTop: "20px" }}>Tracker price: FindAir ONE, €59–89 (MyTherapy)</div>
</div>
</section>

{/* JOURNEY */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "56px 32px 40px" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>02 · HOW WE GOT HERE</div>
<h2 className="serif" style={{ fontSize: "44px", lineHeight: "1.1", margin: "14px 0 0" }}>We changed the idea three times, because the evidence told us to.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0", marginTop: "40px", borderTop: "2px solid #16181D" }}>
<div style={{ padding: "22px 22px 0 0" }}>
<div className="mono" style={{ fontSize: "12px", color: "#6A6F78" }}>IDEA 1 · DROPPED</div>
<div className="serif" style={{ fontSize: "24px", marginTop: "8px", color: "#6A6F78" }}>One inhaler, two medicines</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "8px 0 0" }}>A new drug device needs medicine approval, and combined inhalers already exist.</p>
</div>
<div style={{ padding: "22px 22px 0 0" }}>
<div className="mono" style={{ fontSize: "12px", color: "#6A6F78" }}>IDEA 2 · SET ASIDE</div>
<div className="serif" style={{ fontSize: "24px", marginTop: "8px", color: "#6A6F78" }}>A dock for both inhalers</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "8px 0 0" }}>It only knows the inhaler was moved, not that it was used.</p>
</div>
<div style={{ padding: "22px 22px 0 0" }}>
<div className="mono" style={{ fontSize: "12px", color: "#1C2950" }}>1 DEC 2026 · BUILT</div>
<div className="serif" style={{ fontSize: "24px", marginTop: "8px" }}>Sticker + app</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "8px 0 0" }}>Free, no battery, fits any inhaler. But you have to remember it.</p>
</div>
<div style={{ padding: "22px 0 0 0" }}>
<div className="mono" style={{ fontSize: "12px", color: "#EE5A24" }}>16 DEC 2026 · IN DEVELOPMENT</div>
<div className="serif" style={{ fontSize: "24px", marginTop: "8px" }}>Aerythm Cap</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "8px 0 0" }}>Records the press by itself, so there is nothing to remember.</p>
</div>
</div>
</section>

{/* EXPERIMENT V1 */}
<section id="experiment" style={{ background: "#16181D", color: "#F4F0E7", marginTop: "56px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 32px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
<div className="mono" style={{ fontSize: "13px", color: "#FF8A5C", letterSpacing: "0.08em" }}>03 · OUR EXPERIMENT (V1)</div>
<span className="mono" style={{ fontSize: "11px", letterSpacing: "0.08em", background: "#F4F0E7", color: "#16181D", borderRadius: "999px", padding: "3px 10px" }}>BUILT</span>
<span className="mono" style={{ fontSize: "11px", letterSpacing: "0.08em", border: "1px solid #F4F0E7", borderRadius: "999px", padding: "2px 10px" }}>PILOTING</span>
</div>
<h2 className="serif" style={{ fontSize: "52px", lineHeight: "1.08", margin: "16px 0 0" }}>A sticker and an app.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px", marginTop: "40px" }}>
<div style={{ borderTop: "1px solid #5A5F68", paddingTop: "18px" }}><span className="mono" style={{ color: "#A9AEB8" }}>01</span><div className="serif" style={{ fontSize: "26px", marginTop: "6px" }}>Take your puff as usual.</div></div>
<div style={{ borderTop: "1px solid #5A5F68", paddingTop: "18px" }}><span className="mono" style={{ color: "#A9AEB8" }}>02</span><div className="serif" style={{ fontSize: "26px", marginTop: "6px" }}>Tap your phone on the sticker.</div></div>
<div style={{ borderTop: "1px solid #5A5F68", paddingTop: "18px" }}><span className="mono" style={{ color: "#A9AEB8" }}>03</span><div className="serif" style={{ fontSize: "26px", marginTop: "6px" }}>Aerythm opens. Press Log use.</div></div>
</div>
<p style={{ color: "#C9CDD4", margin: "24px 0 0" }}>No battery, no pairing. Works on recent iPhones and Android phones. You log each dose yourself; the sticker only opens the app.</p>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "24px", marginTop: "56px" }}>
<figure style={{ margin: "0" }}><img src="/images/screen-today.jpg" alt="Aerythm Today screen with the next dose and a Log use button" style={{ width: "100%", borderRadius: "22px", display: "block", border: "1px solid #33363D" }} /><figcaption style={{ fontSize: "14px", color: "#C9CDD4", marginTop: "12px" }}><strong style={{ color: "#F4F0E7" }}>Today</strong> · did I take it?</figcaption></figure>
<figure style={{ margin: "0" }}><img src="/images/screen-one-tap.jpg" alt="Onboarding screen: log in one tap with the sticker" style={{ width: "100%", borderRadius: "22px", display: "block", border: "1px solid #33363D" }} /><figcaption style={{ fontSize: "14px", color: "#C9CDD4", marginTop: "12px" }}><strong style={{ color: "#F4F0E7" }}>One tap</strong> · the sticker opens the log</figcaption></figure>
<figure style={{ margin: "0" }}><img src="/images/screen-reminders.jpg" alt="Reminder screen showing a reminder at 8:00" style={{ width: "100%", borderRadius: "22px", display: "block", border: "1px solid #33363D" }} /><figcaption style={{ fontSize: "14px", color: "#C9CDD4", marginTop: "12px" }}><strong style={{ color: "#F4F0E7" }}>Reminders</strong> · at the times you choose</figcaption></figure>
<figure style={{ margin: "0" }}><img src="/images/screen-history.jpg" alt="History screen with the last 14 days and a Doctor summary button" style={{ width: "100%", borderRadius: "22px", display: "block", border: "1px solid #33363D" }} /><figcaption style={{ fontSize: "14px", color: "#C9CDD4", marginTop: "12px" }}><strong style={{ color: "#F4F0E7" }}>History</strong> · 14 days and a doctor summary</figcaption></figure>
</div>
<p className="mono" style={{ fontSize: "12px", color: "#A9AEB8", margin: "20px 0 0" }}>Real app screens, test profile (not pilot results)</p>

<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px", marginTop: "72px" }}>
<div style={{ background: "#22252C", borderRadius: "16px", padding: "28px" }}><div className="mono" style={{ fontSize: "12px", color: "#A9AEB8" }}>THE TEEN</div><div className="serif" style={{ fontSize: "26px", marginTop: "8px" }}>Did I take it today?</div></div>
<div style={{ background: "#22252C", borderRadius: "16px", padding: "28px" }}><div className="mono" style={{ fontSize: "12px", color: "#A9AEB8" }}>A PARENT</div><div className="serif" style={{ fontSize: "26px", marginTop: "8px" }}>Sees the same log, by invite.</div></div>
<div style={{ background: "#22252C", borderRadius: "16px", padding: "28px" }}><div className="mono" style={{ fontSize: "12px", color: "#A9AEB8" }}>THE DOCTOR</div><div className="serif" style={{ fontSize: "26px", marginTop: "8px" }}>One page instead of a guess.</div></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px 32px", marginTop: "32px", fontSize: "15px", color: "#C9CDD4" }}>
<span>Forgot? Add it later, marked “added later”.</span>
<span>It never changes your schedule or dose.</span>
<span>It can’t tell if you inhaled.</span>
<span>Today’s air quality (NEA PSI) beside your doses.</span>
</div>
</div>
</section>

{/* CAP V2 */}
<section id="cap" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 32px 40px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>04 · OUR PHYSICAL SOLUTION (V2)</div>
<span className="mono" style={{ fontSize: "11px", letterSpacing: "0.08em", border: "1px solid #16181D", borderRadius: "999px", padding: "2px 10px" }}>IN DEVELOPMENT</span>
</div>
<h2 className="serif" style={{ fontSize: "52px", lineHeight: "1.08", margin: "16px 0 0", maxWidth: "820px" }}>The Aerythm Cap: nothing to remember.</h2>
<p style={{ fontSize: "20px", color: "#4A4F59", margin: "18px 0 0", maxWidth: "720px" }}>The sticker works today, but you still have to remember to tap. The cap sits on the canister and records each press by itself.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "48px", alignItems: "stretch" }}>
<div style={{ flex: "1 1 520px", minWidth: "0", background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "20px", padding: "32px", display: "flex", gap: "20px", alignItems: "flex-end", justifyContent: "center" }}>
<img src="/images/cad-assembled.png" alt="Computer design of the Aerythm Cap fitted on an inhaler" style={{ width: "48%", height: "auto", display: "block" }} />
<img src="/images/cad-exploded.png" alt="Exploded computer design of the cap: lid, board, battery and sensor, cap body, magnet post" style={{ width: "30%", height: "auto", display: "block" }} />
</div>
<div style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column" }}>
<div style={{ borderTop: "2px solid #16181D", padding: "18px 0", display: "flex", gap: "18px" }}><span className="mono" style={{ color: "#6A6F78" }}>01</span><div><div className="serif" style={{ fontSize: "26px" }}>Press</div><div style={{ color: "#4A4F59" }}>Use the inhaler as normal. The air path stays clear.</div></div></div>
<div style={{ borderTop: "1px solid #D9D2C3", padding: "18px 0", display: "flex", gap: "18px" }}><span className="mono" style={{ color: "#6A6F78" }}>02</span><div><div className="serif" style={{ fontSize: "26px" }}>The cap notices</div><div style={{ color: "#4A4F59" }}>The cap moves a few millimetres past a small magnet, and a sensor detects it.</div></div></div>
<div style={{ borderTop: "1px solid #D9D2C3", padding: "18px 0", display: "flex", gap: "18px" }}><span className="mono" style={{ color: "#6A6F78" }}>03</span><div><div className="serif" style={{ fontSize: "26px" }}>It remembers</div><div style={{ color: "#4A4F59" }}>It saves the time, up to 128 presses away from home.</div></div></div>
<div style={{ borderTop: "1px solid #D9D2C3", padding: "18px 0", display: "flex", gap: "18px" }}><span className="mono" style={{ color: "#6A6F78" }}>04</span><div><div className="serif" style={{ fontSize: "26px" }}>It reaches the app</div><div style={{ color: "#4A4F59" }}>A home hub uploads it over Bluetooth and Wi-Fi, into the same log.</div></div></div>
</div>
</div>
<p className="mono" style={{ fontSize: "12px", color: "#6A6F78", margin: "16px 0 0" }}>Computer design (CAD), not a photo. The cap isn’t built yet. Design targets, not test results.</p>

<div style={{ display: "flex", flexWrap: "wrap", gap: "40px", marginTop: "64px" }}>
<div style={{ flex: "1 1 560px", minWidth: "0" }}>
<h3 className="serif" style={{ fontSize: "32px", margin: "0" }}>The tests the cap must pass first.</h3>
<div style={{ overflowX: "auto", marginTop: "20px" }}>
<table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", minWidth: "520px" }}>
<thead><tr style={{ textAlign: "left", color: "#4A4F59" }}><th className="mono" style={{ fontWeight: "500", fontSize: "12px", padding: "10px 12px 10px 0", borderBottom: "2px solid #16181D" }}>IT MUST…</th><th className="mono" style={{ fontWeight: "500", fontSize: "12px", padding: "10px 12px", borderBottom: "2px solid #16181D" }}>TO PASS</th><th className="mono" style={{ fontWeight: "500", fontSize: "12px", padding: "10px 0 10px 12px", borderBottom: "2px solid #16181D" }}>RESULT</th></tr></thead>
<tbody>
<tr><td style={{ padding: "12px 12px 12px 0", borderBottom: "1px solid #D9D2C3" }}>Catch real presses</td><td style={{ padding: "12px", borderBottom: "1px solid #D9D2C3" }}>At least 98% of 200+ presses</td><td style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #D9D2C3", color: "#4A4F59" }}>[not tested yet]</td></tr>
<tr><td style={{ padding: "12px 12px 12px 0", borderBottom: "1px solid #D9D2C3" }}>Stay quiet in a school bag</td><td style={{ padding: "12px", borderBottom: "1px solid #D9D2C3" }}>1 false log or fewer in 8 hours</td><td style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #D9D2C3", color: "#4A4F59" }}>[not tested yet]</td></tr>
<tr><td style={{ padding: "12px 12px 12px 0", borderBottom: "1px solid #D9D2C3" }}>Not change how hard you press</td><td style={{ padding: "12px", borderBottom: "1px solid #D9D2C3" }}>Within 5% of normal</td><td style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #D9D2C3", color: "#4A4F59" }}>[not tested yet]</td></tr>
<tr><td style={{ padding: "12px 12px 12px 0", borderBottom: "1px solid #D9D2C3" }}>Stay out of the air path</td><td style={{ padding: "12px", borderBottom: "1px solid #D9D2C3" }}>At least 5 mm clear</td><td style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #D9D2C3", color: "#4A4F59" }}>checked in CAD only</td></tr>
<tr><td style={{ padding: "12px 12px 12px 0", borderBottom: "1px solid #D9D2C3" }}>Reach the app by itself</td><td style={{ padding: "12px", borderBottom: "1px solid #D9D2C3" }}>Within 24 hours</td><td style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #D9D2C3", color: "#4A4F59" }}>[not tested yet]</td></tr>
<tr><td style={{ padding: "12px 12px 12px 0", borderBottom: "1px solid #D9D2C3" }}>Never show a dead cap as a missed dose</td><td style={{ padding: "12px", borderBottom: "1px solid #D9D2C3" }}>Shows “unknown” instead</td><td style={{ padding: "12px 0 12px 12px", borderBottom: "1px solid #D9D2C3", color: "#1C2950", fontWeight: "600" }}>passed in software</td></tr>
</tbody>
</table>
</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "14px 0 0" }}>We test on a rig with empty or trainer inhalers, never with medicine. If a test fails, we say so and change the design.</p>
</div>
<div style={{ flex: "1 1 360px", minWidth: "0" }}>
<div className="placeholder" style={{ width: "100%", aspectRatio: "4 / 3", background: "#E9E2D3", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", color: "#5A5F68", fontSize: "15px", padding: "20px", boxSizing: "border-box" }}>[Photo of the test rig]</div>
<p className="mono" style={{ fontSize: "12px", color: "#6A6F78", margin: "10px 0 0" }}>Test rig · photo to come</p>
</div>
</div>
</section>

{/* EVIDENCE */}
<section id="evidence" style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 32px 40px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>05 · EVIDENCE</div>
<span className="mono" style={{ fontSize: "11px", letterSpacing: "0.08em", border: "1px solid #16181D", borderRadius: "999px", padding: "2px 10px" }}>PILOTING</span>
</div>
<h2 className="serif" style={{ fontSize: "52px", lineHeight: "1.08", margin: "16px 0 0", maxWidth: "860px" }}>We surveyed two countries, and two users are piloting the app.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "24px", marginTop: "44px" }}>
<div style={{ borderTop: "2px solid #16181D", paddingTop: "18px" }}><div className="serif" style={{ fontSize: "60px", lineHeight: "1" }}>[n]</div><div style={{ fontWeight: "600", marginTop: "8px" }}>survey responses</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>from Singapore and China. [x]% said [finding].</div></div>
<div style={{ borderTop: "2px solid #16181D", paddingTop: "18px" }}><div className="serif" style={{ fontSize: "60px", lineHeight: "1" }}>2</div><div style={{ fontWeight: "600", marginTop: "8px" }}>interviews</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>A hospital doctor and a teen with asthma.</div></div>
<div style={{ borderTop: "2px solid #16181D", paddingTop: "18px" }}><div className="serif" style={{ fontSize: "60px", lineHeight: "1" }}>2</div><div style={{ fontWeight: "600", marginTop: "8px" }}>users piloting now</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>Two weeks, on their own inhalers. More are lined up next.</div></div>
<div style={{ borderTop: "2px solid #16181D", paddingTop: "18px" }}><div className="serif" style={{ fontSize: "60px", lineHeight: "1" }}>[n]</div><div style={{ fontWeight: "600", marginTop: "8px" }}>doses logged so far</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>[One thing the pilot showed us.]</div></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "24px", marginTop: "40px" }}>
<div className="placeholder" style={{ flex: "1 1 480px", minWidth: "0", height: "320px", background: "#E9E2D3", borderRadius: "16px", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A5F68", fontSize: "15px" }}>[Survey results chart]</div>
<blockquote style={{ flex: "1 1 360px", minWidth: "0", margin: "0", background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "16px", padding: "32px", boxSizing: "border-box" }}>
<p className="serif" style={{ fontSize: "28px", lineHeight: "1.3", margin: "0" }}>“[A quote from a pilot user or the teen we interviewed, used with permission.]”</p>
<footer style={{ fontSize: "15px", color: "#4A4F59", marginTop: "16px" }}>[Name or role, with permission]</footer>
</blockquote>
</div>
<p className="mono" style={{ fontSize: "12px", color: "#6A6F78", margin: "14px 0 0" }}>Early and small. Not clinical evidence.</p>
</section>

{/* IMPACT */}
<section id="impact" style={{ background: "#FFFFFF", marginTop: "56px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 32px" }}>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
<div className="mono" style={{ fontSize: "13px", color: "#B5400F", letterSpacing: "0.08em" }}>06 · INTENDED IMPACT</div>
<span className="mono" style={{ fontSize: "11px", letterSpacing: "0.08em", border: "1px solid #16181D", borderRadius: "999px", padding: "2px 10px" }}>PLANNED · PRICES UNTESTED</span>
</div>
<h2 className="serif" style={{ fontSize: "52px", lineHeight: "1.08", margin: "16px 0 0", maxWidth: "860px" }}>Start with about 120,000 young Singaporeans. The app is free.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px", marginTop: "44px" }}>
<div><div className="serif" style={{ fontSize: "52px", lineHeight: "1" }}>~120,000</div><div style={{ fontSize: "15px", color: "#33363D", marginTop: "8px" }}>Singapore residents aged 5–19 with asthma (about 1 in 5 of 615,040)</div></div>
<div><div className="serif" style={{ fontSize: "52px", lineHeight: "1" }}>SGD 0.35 bn</div><div style={{ fontSize: "15px", color: "#33363D", marginTop: "8px" }}>a year: the cost of childhood asthma in Singapore (Finkelstein et al., 2021)</div></div>
<div><div className="serif" style={{ fontSize: "52px", lineHeight: "1" }}>Next: China</div><div style={{ fontSize: "15px", color: "#33363D", marginTop: "8px" }}>About 300 million people worldwide have asthma (GINA 2025)</div></div>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px", marginTop: "48px" }}>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "14px", padding: "22px" }}><div className="mono" style={{ fontSize: "12px", color: "#5A5F68" }}>TEEN</div><div style={{ marginTop: "6px" }}>Free app: logs, reminders, sharing</div><div className="serif" style={{ fontSize: "30px", marginTop: "10px" }}>Free</div></div>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "14px", padding: "22px" }}><div className="mono" style={{ fontSize: "12px", color: "#5A5F68" }}>FAMILY</div><div style={{ marginTop: "6px" }}>Aerythm Cap (target price)</div><div className="serif" style={{ fontSize: "30px", marginTop: "10px" }}>SGD 40</div></div>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "14px", padding: "22px" }}><div className="mono" style={{ fontSize: "12px", color: "#5A5F68" }}>FAMILY</div><div style={{ marginTop: "6px" }}>Family plan for several children</div><div className="serif" style={{ fontSize: "30px", marginTop: "10px" }}>[x]/mo</div></div>
<div style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", borderRadius: "14px", padding: "22px" }}><div className="mono" style={{ fontSize: "12px", color: "#5A5F68" }}>CLINIC · SCHOOL</div><div style={{ marginTop: "6px" }}>Licence for clinics and schools</div><div className="serif" style={{ fontSize: "30px", marginTop: "10px" }}>[x]/yr</div></div>
</div>
<p style={{ margin: "20px 0 0", color: "#33363D" }}>Teens use it, parents pay. First: teens 13–18 who use an inhaler daily, then parents of younger children.</p>
</div>
</section>

{/* ROADMAP */}
<section style={{ maxWidth: "1200px", margin: "0 auto", padding: "96px 32px 40px" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>07 · WHAT’S NEXT</div>
<h2 className="serif" style={{ fontSize: "44px", lineHeight: "1.1", margin: "14px 0 0" }}>The next 12 months, and what we need.</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", marginTop: "40px", borderTop: "2px solid #16181D" }}>
<div style={{ padding: "20px 18px 0 0" }}><div className="mono" style={{ fontSize: "12px", color: "#1C2950" }}>DEC 2026 · NOW</div><div className="serif" style={{ fontSize: "22px", marginTop: "6px" }}>Cap tests</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>30 Dec: pass, fix or rethink</div></div>
<div style={{ padding: "20px 18px 0 0" }}><div className="mono" style={{ fontSize: "12px", color: "#1C2950" }}>JAN 2027 · NEXT</div><div className="serif" style={{ fontSize: "22px", marginTop: "6px" }}>Doctor feedback</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>on the summary page</div></div>
<div style={{ padding: "20px 18px 0 0" }}><div className="mono" style={{ fontSize: "12px", color: "#6A6F78" }}>FEB–MAR 2027</div><div className="serif" style={{ fontSize: "22px", marginTop: "6px" }}>4-week pilot</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>with [school or clinic]; first caps, if tests pass</div></div>
<div style={{ padding: "20px 18px 0 0" }}><div className="mono" style={{ fontSize: "12px", color: "#6A6F78" }}>MID 2027</div><div className="serif" style={{ fontSize: "22px", marginTop: "6px" }}>Privacy review</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>keep health data safe</div></div>
<div style={{ padding: "20px 0 0 0" }}><div className="mono" style={{ fontSize: "12px", color: "#6A6F78" }}>LATE 2027</div><div className="serif" style={{ fontSize: "22px", marginTop: "6px" }}>Phone app</div><div style={{ fontSize: "15px", color: "#4A4F59" }}>connects to the cap, no hub needed</div></div>
</div>
<p style={{ margin: "32px 0 0" }}>About <strong>SGD [x]</strong> for the first 12 months: cap parts and testing [x] · pilot [x] · hosting and privacy [x]. From prizes, grants, and school or clinic partners. Dates are targets.</p>
</section>

{/* VIDEO */}
<section id="video" style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 32px 40px" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>08 · INNOVATION VIDEO</div>
<h2 className="serif" style={{ fontSize: "44px", lineHeight: "1.1", margin: "14px 0 28px" }}>See Aerythm in use.</h2>
{/* VIDEO: when the video is on YouTube (unlisted), replace the placeholder div below with:
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Aerythm innovation video" style="width: 100%; aspect-ratio: 16 / 9; border: 0; border-radius: 20px" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe>
*/}
<div className="placeholder" style={{ width: "100%", aspectRatio: "16 / 9", background: "#16181D", color: "#C9CDD4", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "17px" }}>[Innovation video · unlisted YouTube embed, 3–5 min]</div>
</section>

{/* TEAM */}
<section id="team" style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 32px 96px" }}>
<div className="mono" style={{ fontSize: "13px", color: "#EE5A24", letterSpacing: "0.08em" }}>09 · THE TEAM</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "48px", marginTop: "20px", alignItems: "center" }}>
<div className="placeholder" style={{ flex: "1 1 460px", minWidth: "0", aspectRatio: "3 / 2", background: "#E9E2D3", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A5F68", fontSize: "15px" }}>[Team photo: Ming and Stanley, one holding a stickered inhaler]</div>
<div style={{ flex: "1 1 420px", minWidth: "0" }}>
<h2 className="serif" style={{ fontSize: "44px", lineHeight: "1.1", margin: "0" }}>Two 16-year-olds who grew up next to a friend with asthma.</h2>
<div style={{ display: "flex", flexDirection: "column", gap: "18px", marginTop: "28px" }}>
<div style={{ borderTop: "1px solid #D9D2C3", paddingTop: "14px" }}><div className="serif" style={{ fontSize: "24px" }}>Ming</div><div style={{ color: "#4A4F59" }}>Software, product and business. Built the Aerythm app.</div></div>
<div style={{ borderTop: "1px solid #D9D2C3", paddingTop: "14px" }}><div className="serif" style={{ fontSize: "24px" }}>Stanley</div><div style={{ color: "#4A4F59" }}>Hardware, testing and primary research. Ran the surveys and pilot; building the cap.</div></div>
<div style={{ borderTop: "1px solid #D9D2C3", paddingTop: "14px" }}><div className="serif" style={{ fontSize: "24px" }}>Ash, mentor</div><div style={{ color: "#4A4F59" }}>Learning design and technology (Stanford MS), Build Learning.</div></div>
</div>
<p style={{ fontSize: "15px", color: "#4A4F59", margin: "22px 0 0" }}>UWCSEA East, Singapore · Contact: [team email]</p>
</div>
</div>
</section>

{/* FOOTER */}
<footer style={{ background: "#1C2950", color: "#F4F0E7" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "64px 32px 48px", display: "flex", flexWrap: "wrap", gap: "40px" }}>
<div style={{ flex: "1 1 360px", minWidth: "0" }}>
<div className="serif" style={{ fontSize: "40px", lineHeight: "1.1" }}>Know when you took it.</div>
<p style={{ color: "#C9CDD4", margin: "16px 0 0", fontSize: "15px" }}>Aerythm does not give medical advice or change anyone’s dose. Always follow your doctor’s asthma plan. The Aerythm Cap is in development and has not been tested on medicine.</p>
</div>
<div style={{ flex: "1 1 520px", minWidth: "0" }}>
<div className="mono" style={{ fontSize: "12px", color: "#B9C0D6", letterSpacing: "0.08em" }}>SOURCES</div>
<ol style={{ listStyle: "decimal", fontSize: "13px", lineHeight: "1.5", color: "#C9CDD4", margin: "12px 0 0", paddingLeft: "20px", columns: "2", columnGap: "32px" }}>
<li>HealthHub (MOH Singapore). Asthma, 2024.</li>
<li>J Asthma 2022;59(10):2024–2027.</li>
<li>Koh YLE et al. Front Pharmacol 2025.</li>
<li>Chan AHY et al. Lancet Respir Med 2015.</li>
<li>Foster JM et al. J Allergy Clin Immunol 2014.</li>
<li>MyTherapy. FindAir ONE €59–89.</li>
<li>App Store listings, checked Dec 2026.</li>
<li>Finkelstein EA et al. BMJ Open Respir Res 2021.</li>
<li>Dept of Statistics Singapore, 2026.</li>
<li>GINA report 2025.</li>
<li>NEA 24-hour PSI readings.</li>
<li>Claude (Anthropic): research and drafting help, Dec 2026.</li>
</ol>
</div>
</div>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 32px 40px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", fontSize: "13px", color: "#B9C0D6", borderTop: "1px solid #33406A", paddingTop: "20px" }}>
<span>© 2027 Aerythm · A Conrad Challenge 2026–27 entry</span>
<span>[website URL] · [Privacy note: no real names or health data are shown on this site]</span>
</div>
</footer>
</div>
  );
}
