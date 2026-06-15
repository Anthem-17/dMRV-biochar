import React, { useState, useEffect } from "react";
import {
  Sprout, Cpu, LineChart, MapPin, FileCheck, ArrowRight, CheckCircle2,
  ShieldCheck, Network, Calculator, Thermometer, Timer, Gauge, TrendingUp,
  User, Building2, Mail, Phone, MessageSquare,
} from "lucide-react";

/**
 * Emertech Innovations — Biochar dMRV landing page
 *
 * NOTE: the Claude artifact preview ships only Tailwind's prebuilt utilities
 * (no JIT compiler), so arbitrary/responsive grid classes like
 * `grid-cols-[3fr_2fr]` or `md:grid-cols-3` don't render. All multi-column
 * layouts are therefore defined as plain CSS grid classes in the <style>
 * block below — these work in the preview AND in your Vite + Tailwind build.
 *
 * LOGO: paste the base64 data URI from App.jsx into LOGO_SRC via your Python
 * copy step (never retype). Text fallback renders until then.
 */

const LOGO_SRC = "";
const GRAD = "bg-gradient-to-r from-violet-600 to-fuchsia-600";
const GRAD_TEXT = "bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent";
const FOOTER_BG = "#1d1339";

const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

function Logo() {
  return (
    <button onClick={() => scrollToId("top")} className="flex items-center gap-2.5">
      {LOGO_SRC ? (
        <img src={LOGO_SRC} alt="Emertech Innovations" className="h-9 w-auto" />
      ) : (
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${GRAD} font-bold text-white`}>E</span>
      )}
      <span className="text-left leading-tight">
        <span className="block text-base font-bold text-slate-900">Emertech</span>
        <span className="-mt-1 block text-xs font-medium tracking-wide text-slate-500">Innovations</span>
      </span>
    </button>
  );
}

function PrimaryCTA({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full ${GRAD} px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-105 hover:shadow-xl ${className}`}
    >
      {children}
    </button>
  );
}

/* ---------- Dashboard mock UIs ---------- */
function MockFeedstock() {
  const rows = [
    { id: "BIO-2041", coords: "21.17°N, 72.83°E", check: "Passed" },
    { id: "BIO-2042", coords: "19.07°N, 72.87°E", check: "Passed" },
    { id: "BIO-2043", coords: "18.52°N, 73.86°E", check: "Passed" },
  ];
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-slate-500">Feedstock batches · live ledger</p>
      <div className="overflow-hidden rounded-xl border border-slate-100">
        <div className="g-table bg-slate-50 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span>Batch ID</span><span>Origin coordinates</span><span>Deforestation</span>
        </div>
        {rows.map((r) => (
          <div key={r.id} className="g-table items-center border-t border-slate-100 px-4 py-3 text-sm">
            <span className="font-semibold text-slate-800">{r.id}</span>
            <span className="text-slate-500">{r.coords}</span>
            <span className="inline-flex items-center gap-1.5 text-emerald-600"><CheckCircle2 className="h-4 w-4" /> {r.check}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function Gauge3({ icon: Icon, label, value, sub }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4">
      <div className="flex items-center gap-2 text-slate-500"><Icon className="h-4 w-4 text-violet-600" /><span className="text-xs font-medium">{label}</span></div>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-400">{sub}</p>
    </div>
  );
}
function MockPyrolysis() {
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-slate-500">IoT pyrolysis controller · Reactor 03</p>
      <div className="g-3" style={{ gap: "0.75rem" }}>
        <Gauge3 icon={Thermometer} label="Burn temp" value="650°C" sub="optimal range" />
        <Gauge3 icon={Timer} label="Residence" value="22 min" sub="held steady" />
        <Gauge3 icon={Gauge} label="Yield" value="32%" sub="biochar / biomass" />
      </div>
      <div className="flex items-center justify-between rounded-xl bg-violet-50 px-4 py-3">
        <span className="text-sm font-medium text-violet-800">Tamper-proof signature</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700"><ShieldCheck className="h-4 w-4" /> Verified</span>
      </div>
    </div>
  );
}
function MockLCA() {
  const bars = [
    { label: "Production emissions", val: 18, color: "bg-rose-400", w: "32%" },
    { label: "Sequestered carbon", val: 56, color: "bg-violet-500", w: "100%" },
  ];
  return (
    <div className="space-y-4">
      <p className="text-xs font-medium text-slate-500">Life cycle assessment · per 100t feedstock</p>
      <div className="space-y-3">
        {bars.map((b) => (
          <div key={b.label}>
            <div className="mb-1 flex items-center justify-between text-sm"><span className="text-slate-600">{b.label}</span><span className="font-semibold text-slate-800">{b.val} tCO₂e</span></div>
            <div className="h-3 w-full rounded-full bg-slate-100"><div className={`h-3 rounded-full ${b.color}`} style={{ width: b.w }} /></div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between rounded-xl border border-violet-100 bg-violet-50 px-4 py-3">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-violet-800"><TrendingUp className="h-4 w-4" /> Net carbon removal</span>
        <span className={`text-xl font-bold ${GRAD_TEXT}`}>38 tCO₂e</span>
      </div>
    </div>
  );
}
function MockSink() {
  const pins = [
    { top: "28%", left: "30%", label: "Agricultural soil" },
    { top: "58%", left: "62%", label: "Concrete additive" },
    { top: "44%", left: "48%", label: "Soil amendment" },
  ];
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-slate-500">Carbon sink registry · geo-fenced application</p>
      <div
        className="relative h-48 overflow-hidden rounded-xl border border-slate-100"
        style={{ background: "radial-gradient(circle at 30% 30%, #ede9fe, transparent 60%), radial-gradient(circle at 70% 70%, #fae8ff, transparent 55%)" }}
      >
        <div
          className="absolute inset-0"
          style={{ opacity: 0.4, backgroundImage: "linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />
        {pins.map((p) => (
          <div key={p.label} className="absolute" style={{ top: p.top, left: p.left, transform: "translate(-50%,-100%)" }}>
            <div className="flex flex-col items-center">
              <span className="whitespace-nowrap rounded-md bg-white px-2 py-0.5 text-xs font-medium text-slate-700 shadow-sm">{p.label}</span>
              <MapPin className="mt-0.5 h-6 w-6 fill-violet-600 text-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function MockCert() {
  const standards = ["Puro.earth", "Verra VCS", "European Biochar Certificate (EBC)"];
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-slate-500">Certification compiler · auto-generated</p>
      <div className="rounded-xl border border-slate-100 p-4">
        <div className="flex items-center gap-2">
          <FileCheck className="h-5 w-5 text-violet-600" />
          <span className="text-sm font-semibold text-slate-800">CDR_Credit_Dossier_v3.pdf</span>
          <span className="ml-auto rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">Ready to submit</span>
        </div>
        <div className="mt-4 space-y-2">
          {standards.map((s) => (
            <div key={s} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-600">
              <CheckCircle2 className="h-4 w-4 text-violet-600" /><span>{s}</span><span className="ml-auto text-xs font-medium text-slate-400">mapped</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const FEATURES = [
  { key: "feedstock", icon: Sprout, title: "Biomass feedstock tracking", desc: "Trace every batch from field to reactor with origin proof and deforestation checks.", Mock: MockFeedstock },
  { key: "pyrolysis", icon: Cpu, title: "IoT pyrolysis integration", desc: "Pull live reactor telemetry straight into a tamper-proof record.", Mock: MockPyrolysis },
  { key: "lca", icon: LineChart, title: "Life cycle assessment", desc: "Net production emissions against sequestered carbon for a defensible CDR score.", Mock: MockLCA },
  { key: "sink", icon: MapPin, title: "Carbon sink application", desc: "Geo-fence where biochar lands and prove permanence of the sink.", Mock: MockSink },
  { key: "cert", icon: FileCheck, title: "Registry-ready certification", desc: "Compile a submission dossier for Puro.earth, Verra, or EBC in one click.", Mock: MockCert },
];

const NAV = [["Overview", "overview"], ["Platform", "platform"], ["Dashboard", "dashboard"], ["Why Emertech", "why"]];

const HERO_BULLETS = [
  "IoT-verified pyrolysis monitoring",
  "Registry-approved CDR methodologies",
  "Highly durable carbon sinks",
  "End-to-end feedstock traceability",
];

const OWNERS = [
  { icon: Network, title: "Trace the full carbon journey", desc: "Track biomass to biochar to a permanent sink, with a verifiable record at every handoff." },
  { icon: Calculator, title: "Simplify CDR reporting", desc: "Turn raw reactor and field data into registry-ready submissions without the manual spreadsheet work." },
  { icon: ShieldCheck, title: "Issue durable, high-trust credits", desc: "Back every credit with permanence evidence buyers and verifiers can independently check." },
];

const PLATFORM = [
  { icon: Sprout, tag: "CORE", title: "Feedstock passport", desc: "Issue verifiable origin records for every biomass batch entering the reactor." },
  { icon: Network, tag: "TRACEABILITY", title: "Chain-of-custody tracking", desc: "Follow material from biomass through pyrolysis to its final carbon sink." },
  { icon: Cpu, tag: "MONITORING", title: "IoT pyrolysis monitoring", desc: "Stream live reactor telemetry — temperature, residence time, and yield." },
  { icon: Calculator, tag: "ACCOUNTING", title: "Net CDR accounting", desc: "Net out process emissions against sequestered carbon automatically." },
  { icon: MapPin, tag: "PERMANENCE", title: "Permanence verification", desc: "Geo-fence application sites and evidence the durability of each sink." },
  { icon: ShieldCheck, tag: "COMPLIANCE", title: "Immutable audit trail", desc: "Cryptographic records keep every data point ready for third-party audit." },
];

const WHY_SMALL = [
  ["Methodology-aligned by default", "Built for EBC & Puro.earth, updated as standards evolve."],
  ["Automated net-CDR", "Life cycle carbon computed directly from your data inputs."],
  ["Live reactor dashboards", "Real-time pyrolysis telemetry for every batch in the field."],
  ["Tamper-proof ledger", "Cryptographic records ensure audit-ready documentation."],
  ["One-click dossiers", "Compile registry submissions in minutes, not weeks."],
  ["Geo-fenced sink proof", "Permanence you can verify and buyers can trust."],
];

export default function BiocharDMRV() {
  const [active, setActive] = useState("feedstock");
  const [activeSection, setActiveSection] = useState("overview");
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });
  const current = FEATURES.find((f) => f.key === active);
  const ActiveMock = current.Mock;
  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    NAV.forEach(([, id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="min-h-screen bg-white font-sans text-slate-900 antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        .font-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        html { scroll-behavior: smooth; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn .35s ease both; }

        /* Layout grids defined in plain CSS so they render without a Tailwind compiler */
        .g-hero  { display: grid; gap: 3rem;   align-items: start; grid-template-columns: 3fr 2fr; }
        .g-dash  { display: grid; gap: 1.5rem;  align-items: start; grid-template-columns: 0.9fr 1.1fr; }
        .g-3     { display: grid; gap: 1.5rem;  grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .g-2     { display: grid; gap: 1rem;    grid-template-columns: 1fr 1fr; }
        .g-footer{ display: grid; gap: 3rem;    grid-template-columns: 1fr 1fr; }
        .g-table { display: grid; grid-template-columns: 1fr 1.3fr 1fr; }

        @media (max-width: 980px) { .g-hero, .g-dash { grid-template-columns: 1fr; } }
        @media (max-width: 820px) { .g-3, .g-footer  { grid-template-columns: 1fr; } }
        @media (max-width: 560px) { .g-2             { grid-template-columns: 1fr; } }
      `}</style>

      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Logo />
          <div className="hidden items-center gap-8 text-sm md:flex">
            {NAV.map(([label, id]) => {
              const on = activeSection === id;
              return (
                <button key={id} onClick={() => scrollToId(id)}
                  className={`transition ${on ? "font-semibold text-violet-700" : "font-medium text-slate-600 hover:text-violet-700"}`}>
                  {label}
                </button>
              );
            })}
          </div>
          <PrimaryCTA onClick={() => scrollToId("contact")}>Get Compliant</PrimaryCTA>
        </nav>
      </header>

      {/* Hero — 60/40 split: text left, contact form right */}
      <section id="overview" className="bg-violet-50">
        <div className="g-hero mx-auto max-w-7xl px-6 py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-700">
              <span className="h-2 w-2 rounded-full bg-violet-600" /> BIOCHAR dMRV — LIVE
            </span>
            <h1 className="mt-6 text-5xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Measure, Verify, and Scale Your <span className={GRAD_TEXT}>Biochar Carbon Removal.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-500">
              Emertech gives project developers, CSR teams, and buyers a single platform to measure, report, and
              verify biochar carbon removal — with transparent, audit-ready data from feedstock to final sink.
            </p>
            <ul className="mt-8 space-y-3">
              {HERO_BULLETS.map((b) => (
                <li key={b} className="flex items-center gap-3 text-slate-700"><CheckCircle2 className="h-5 w-5 text-violet-600" /> {b}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryCTA onClick={() => scrollToId("dashboard")}>See the Platform <ArrowRight className="h-4 w-4" /></PrimaryCTA>
              <button onClick={() => scrollToId("contact")} className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-6 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50">
                Read the EBC Guide
              </button>
            </div>
            <div className="mt-8 flex max-w-xl items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-600"><FileCheck className="h-5 w-5" /></span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">Durable CDR</p>
                <p className="text-sm font-medium text-slate-700">Puro.earth & EBC certified methodologies — supported out of the box</p>
              </div>
            </div>
          </div>

          {/* contact form — sits beside the hero text */}
          <div id="contact" className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl">
            <div className={`${GRAD} px-7 py-6 text-white`}>
              <h2 className="text-2xl font-bold">Get in touch with our team</h2>
              <p className="mt-1 text-sm text-white/80">See how Emertech can power your Biochar dMRV reporting.</p>
            </div>
            <div className="space-y-4 p-7">
              <div className="g-2">
                <Input icon={User} placeholder="Full name" value={form.name} onChange={setField("name")} />
                <Input icon={Building2} placeholder="Company" value={form.company} onChange={setField("company")} />
                <Input icon={Mail} placeholder="Work email" value={form.email} onChange={setField("email")} />
                <Input icon={Phone} placeholder="Phone (optional)" value={form.phone} onChange={setField("phone")} />
              </div>
              <div className="flex items-start gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5">
                <MessageSquare className="mt-2 h-4 w-4 shrink-0 text-slate-400" />
                <textarea rows={3} placeholder="Tell us about your Biochar dMRV needs" value={form.message} onChange={setField("message")}
                  className="w-full resize-none bg-transparent py-1.5 text-sm text-slate-700 outline-none placeholder:text-slate-400" />
              </div>
              <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
                <span className="flex items-center gap-2.5 text-sm text-slate-600"><span className="h-5 w-5 rounded border border-slate-300 bg-white" /> I'm not a robot</span>
                <span className="text-xs leading-tight text-slate-400">reCAPTCHA</span>
              </div>
              <PrimaryCTA onClick={() => {}} className="w-full py-4 text-base">Request a Biochar dMRV demo</PrimaryCTA>
              <p className="text-center text-xs text-slate-400">By submitting, you agree to be contacted regarding your inquiry.</p>
            </div>
          </div>
        </div>
      </section>

      {/* For CDR project owners — boxed cards, side by side */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-violet-600">For CDR project owners</p>
        <div className="g-3 mt-12">
          {OWNERS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:shadow-lg">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-violet-600"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-5 text-2xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-600">Emertech platform offers</p>
            <h2 className="mt-3 text-4xl font-bold">A complete biochar dMRV platform</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">Everything you need to take a biochar credit from feedstock to issuance, in one workflow.</p>
          </div>
          <div className="g-3 mt-14">
            {PLATFORM.map(({ icon: Icon, tag, title, desc }) => (
              <div key={title} className="rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-violet-600"><Icon className="h-5 w-5" /></span>
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold tracking-wide text-violet-600">{tag}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard — tabs LEFT, live view RIGHT */}
      <section id="dashboard" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-600">Live dashboard</p>
          <h2 className="mt-3 text-4xl font-bold">One platform, the full carbon journey</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">Walk through how Emertech measures, reports, and verifies every stage of a biochar credit.</p>
        </div>
        <div className="g-dash mt-14">
          <div className="space-y-3">
            {FEATURES.map((f) => {
              const on = f.key === active;
              const Icon = f.icon;
              return (
                <button key={f.key} onClick={() => setActive(f.key)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition ${on ? "border-violet-300 bg-violet-50 shadow-sm" : "border-slate-100 bg-white hover:border-violet-200"}`}>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${on ? `${GRAD} text-white` : "bg-violet-50 text-violet-600"}`}><Icon className="h-5 w-5" /></span>
                  <span>
                    <span className={`block font-semibold ${on ? "text-violet-900" : "text-slate-800"}`}>{f.title}</span>
                    <span className="mt-0.5 block text-sm text-slate-500">{f.desc}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-rose-300" /><span className="h-3 w-3 rounded-full bg-amber-300" /><span className="h-3 w-3 rounded-full bg-emerald-300" />
              <span className="ml-3 text-xs font-medium text-slate-400">emertech.io / biochar / {active}</span>
            </div>
            <div key={active} className="animate-fade-in"><ActiveMock /></div>
          </div>
        </div>
      </section>

      {/* Why Emertech */}
      <section id="why" className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-violet-600">Why Emertech</p>
            <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">A team that makes carbon removal projects easier to run</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-500">Expert guidance, tailored support, and proactive management for a smooth path to issuance.</p>
          </div>
          <div className="g-3 mt-14">
            {WHY_SMALL.map(([title, desc]) => (
              <div key={title} className="rounded-2xl border border-slate-100 bg-white p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
                  <div>
                    <p className="font-semibold text-slate-800">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-500">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <PrimaryCTA onClick={() => scrollToId("contact")} className="px-8 py-4 text-base">Calculate Your CDR Potential <ArrowRight className="h-4 w-4" /></PrimaryCTA>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="company" style={{ backgroundColor: FOOTER_BG }} className="text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="g-footer">
            <div>
              <h3 className="text-2xl font-bold">Explore our broader ecosystem</h3>
              <p className="mt-4 max-w-md leading-relaxed text-white/60">Emertech builds measurement, reporting, and verification across carbon markets — from agriculture to durable carbon removal.</p>
              <a href="https://emertech.io/" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Visit Emertech.io <ArrowRight className="h-4 w-4" /></a>
            </div>
            <div className="space-y-4">
              {[["Agriculture dMRV", "Soil carbon & regenerative practices"], ["EU Battery Passports", "Compliance for battery manufacturers"]].map(([title, sub]) => (
                <a key={title} href="#" className="flex items-center justify-between rounded-2xl bg-white/5 px-6 py-5 transition hover:bg-white/10">
                  <span><span className="block font-semibold">{title}</span><span className="mt-0.5 block text-sm text-white/50">{sub}</span></span>
                  <ArrowRight className="h-5 w-5 text-white/40" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-sm text-white/40 md:flex-row">
            <span>© 2026 Emertech. All rights reserved.</span>
            <span>Shelton Sapphire, CBD Belapur</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Input({ icon: Icon, placeholder, value, onChange }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-slate-200 px-3.5 py-2.5 focus-within:border-violet-300">
      <Icon className="h-4 w-4 shrink-0 text-slate-400" />
      <input value={value} onChange={onChange} placeholder={placeholder} className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400" />
    </div>
  );
}
