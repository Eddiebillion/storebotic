import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Bot, Boxes, Building2, Calculator,
  Check, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Cog, Cpu,
  Factory, Forklift, Gauge, Layers, Mail, MapPin, Menu, Minus, PackageCheck,
  Phone, Pill, Plus, Quote, Ruler, Settings, ShieldCheck, ShoppingCart,
  Snowflake, Timer, Trash2, Truck, Warehouse, Wrench, X, Zap,
} from "lucide-react";
import { SpeedInsights } from '@vercel/speed-insights/react';
import heroUrl from "./assets/275bf2d5cda43e74-image_e3cce1ca621a.webp";
import craneUrl from "./assets/1542e4fd4b995167-image_a476f2ab1bb3.webp";
import agvUrl from "./assets/37fde68bbb48d85c-image_f323701a73cb.webp";
import amrUrl from "./assets/ead3c04197286a29-image_eaa50b32783d.webp";
import conveyorUrl from "./assets/6c44cf695680b437-image_d8f660f06773.webp";
import forkliftUrl from "./assets/4c0c2015fafe493c-image_adc84028f838.webp";
import rgvUrl from "./assets/22b62e72313c93c1-image_c7587b0e0bcd.webp";
import monorailUrl from "./assets/b1b918b87a02075b-image_2207a74e810b.webp";

/* ---------------- data ---------------- */

type Category = "All" | "Storage" | "Transport" | "Software";
type Product = {
  id: string; name: string; cat: Exclude<Category, "All">; blurb: string;
  capacity: string; throughput: string; footprint: string; price: string;
  img?: string; imgAlt?: string; imgPos?: string; tag?: string;
};

const PRODUCTS: Product[] = [
  { id: "asrs-crane", name: "SB Crane AS/RS — Unit Load", cat: "Storage", tag: "Best seller",
    blurb: "Double-mast stacker crane for full-pallet storage in rack aisles up to 42 m high. Works lights-out, around the clock.",
    capacity: "2,400–18,000 pallet positions", throughput: "Up to 120 pallets/hr per aisle", footprint: "Aisle width 1.6 m",
    price: "₦185M – ₦640M installed", img: craneUrl, imgAlt: "AS/RS stacker crane moving pallets in a high-bay automated warehouse" },
  { id: "shuttle", name: "SB Shuttle — Pallet & Tote", cat: "Storage",
    blurb: "Radio shuttles run inside deep-lane racking, feeding lifts at the aisle end. Dense storage without forklifts in the lane.",
    capacity: "Up to 40 pallets deep per lane", throughput: "Up to 90 moves/hr per shuttle", footprint: "4-way shuttle option",
    price: "₦95M – ₦380M installed" },
  { id: "vlm", name: "SB Vertical Lift Module", cat: "Storage",
    blurb: "Trays come to the operator at waist height. Stores small parts, tools and spares in a fraction of the floor space.",
    capacity: "Up to 60,000 kg per unit", throughput: "Up to 350 picks/hr per unit", footprint: "From 7.5 m² floor area",
    price: "₦48M – ₦120M per unit" },
  { id: "agv", name: "SB AGV — Automated Guided Vehicle", cat: "Transport",
    blurb: "Guided vehicles follow set routes for repeatable pallet and trolley moves between receiving, storage and dispatch, with LiDAR safety scanning.",
    capacity: "Loads up to 3,000 kg", throughput: "24/7, opportunity charging", footprint: "Works in existing aisles",
    price: "₦55M – ₦190M per vehicle", img: agvUrl, imgPos: "object-[30%_center]", imgAlt: "Man in a navy suit holding a tablet inspecting an automated guided vehicle carrying boxed pallets in a warehouse aisle" },
  { id: "amr", name: "SB AMR — Autonomous Mobile Robot", cat: "Transport",
    blurb: "Autonomous mobile robots bring shelving pods to pick stations and navigate around people. Add robots as order volume grows — no fixed track.",
    capacity: "Pods up to 600 kg", throughput: "Up to 450 picks/hr per station", footprint: "No floor infrastructure",
    price: "₦38M – ₦260M per fleet", img: amrUrl, imgAlt: "Autonomous mobile robot carrying shelving in a goods-to-person warehouse" },
  { id: "sortation", name: "SB Sort — Conveyor & Sortation", cat: "Transport", tag: "E-commerce ready",
    blurb: "Belt, roller and cross-belt sorters that induct, scan, weigh and divert parcels to the right outbound lane automatically.",
    capacity: "Parcels 0.1–35 kg", throughput: "Up to 12,000 parcels/hr", footprint: "Modular, from 18 m line",
    price: "₦72M – ₦410M installed", img: conveyorUrl, imgAlt: "Conveyor and sortation line moving parcels in a fulfilment centre" },
  { id: "driverless-forklift", name: "SB Automated / Driverless Forklift", cat: "Transport",
    blurb: "Driverless forklifts pick, lift and place pallets into racking on their own, keeping people clear of the highest-risk moves in the building.",
    capacity: "Loads up to 2,500 kg", throughput: "Lift height up to 8 m", footprint: "Standard pallet racking",
    price: "₦68M – ₦210M per vehicle", img: forkliftUrl, imgAlt: "Automated driverless forklift lifting a pallet in a warehouse" },
  { id: "rgv", name: "SB RGV — Rail Guided Vehicle / Shuttle", cat: "Transport",
    blurb: "Rail-guided shuttles run fixed loops at speed, feeding cranes, lifts and workstations where the route never changes and throughput matters most.",
    capacity: "Loads up to 1,500 kg", throughput: "Up to 180 moves/hr per loop", footprint: "Floor or elevated rail",
    price: "₦44M – ₦160M installed", img: rgvUrl, imgAlt: "Rail guided vehicle shuttle running on its track in an automated warehouse" },
  { id: "monorail", name: "SB Overhead Monorail Transport", cat: "Transport",
    blurb: "Overhead carriers move totes, garments and components above the floor, freeing ground space for people, picking and forklift routes.",
    capacity: "Carriers up to 500 kg", throughput: "Continuous loop flow", footprint: "Ceiling-mounted, no floor loss",
    price: "₦58M – ₦230M installed", img: monorailUrl, imgAlt: "Overhead monorail transport carriers moving loads above a warehouse floor" },
  { id: "wms", name: "SB WMS — Warehouse Software", cat: "Software", tag: "Included with systems",
    blurb: "The control layer for every StoreBotics system: slotting, task interleaving, inventory accuracy and live dashboards.",
    capacity: "Unlimited SKUs & sites", throughput: "Real-time, sub-second tasks", footprint: "Cloud or on-premise",
    price: "₦9.5M/yr licence + setup" },
  { id: "wcs", name: "SB Control — WCS & Digital Twin", cat: "Software",
    blurb: "Machine control plus a live 3D twin of your warehouse, so supervisors see bottlenecks before they cost an hour.",
    capacity: "All SB equipment, one screen", throughput: "Predictive maintenance alerts", footprint: "Browser-based",
    price: "₦6M/yr licence + setup" },
];

const SOLUTIONS = [
  { icon: Warehouse, name: "AS/RS — Automated Storage & Retrieval", benefit: "Store pallets up to 42 m high and retrieve any one in under two minutes, with no forklift in the aisle.", spec: "99.7% inventory accuracy · 24/7 lights-out" },
  { icon: Layers, name: "Shuttle Systems", benefit: "Deep-lane density for fast-moving SKUs — ideal when the same product arrives by the truckload.", spec: "Up to 40 pallets deep · −60% aisle space" },
  { icon: Boxes, name: "Vertical Lift Modules", benefit: "Small parts, spares and tools delivered to the operator. Reclaim up to 85% of the floor they sit on.", spec: "350 picks/hr · goods-to-person ergonomics" },
  { icon: Bot, name: "AGV & AMR Robots", benefit: "Driverless transport that scales one robot at a time, from a single tugger route to a full goods-to-person fleet.", spec: "LiDAR safety · fleet manager included" },
  { icon: PackageCheck, name: "Conveyor & Sortation", benefit: "Induct once, and parcels are scanned, weighed, labelled and sorted to outbound lanes without re-handling.", spec: "Up to 12,000 parcels/hr · 99.9% sort accuracy" },
  { icon: Cpu, name: "WMS Software", benefit: "One system directing people, cranes and robots — with the audit trail pharma and FMCG customers demand.", spec: "SAP / Oracle / Dynamics integration" },
];

const INDUSTRIES = [
  { icon: ShoppingCart, name: "E-commerce", line: "Same-day dispatch at peak-season volumes, without tripling headcount every November.", metric: "3× order throughput" },
  { icon: Pill, name: "Pharma", line: "Batch traceability, FEFO picking and validated temperature zones for regulated distribution.", metric: "100% batch traceability" },
  { icon: Boxes, name: "FMCG", line: "High-velocity pallet handling for beverages, foods and household goods moving by the truckload.", metric: "120 pallets/hr per aisle" },
  { icon: Cog, name: "Automotive", line: "Sequenced parts delivery to line-side, with spares stored dense and picked accurately.", metric: "−45% line-side stock" },
  { icon: Snowflake, name: "Cold Chain", line: "Cranes and shuttles rated to −30 °C, so people spend minutes — not shifts — in the freezer.", metric: "Rated to −30 °C" },
  { icon: Factory, name: "Manufacturing", line: "Raw material and finished-goods buffers that feed production automatically, day and night.", metric: "24/7 buffer replenishment" },
];

const PROCESS = [
  { icon: ClipboardCheck, name: "Audit", time: "Week 1–2", text: "We measure your building, SKU profile and order data on site, then model what automation can honestly save you — including when the answer is 'not yet'." },
  { icon: Ruler, name: "Design", time: "Week 3–6", text: "Layout, simulation and a fixed-price proposal. You see throughput and payback modelled against your own peak day, not an average one." },
  { icon: Factory, name: "Manufacture", time: "Month 2–5", text: "Cranes, shuttles and conveyors are built and factory-tested, with Nigerian fabrication for racking and steelwork to keep lead times and costs down." },
  { icon: Wrench, name: "Install", time: "Month 5–7", text: "Phased installation around live operations wherever possible, then commissioning, load testing and operator training for your team." },
  { icon: ShieldCheck, name: "Support", time: "Ongoing", text: "Enugu-based engineers, spare parts held in-country, remote diagnostics and a 4-hour response SLA on critical faults." },
];

const PROJECTS = [
  { place: "Lagos — E-commerce fulfilment", title: "Sortation + AMR goods-to-person for a national online retailer", metrics: [["3.2×", "orders per day"], ["11 min", "order-to-dispatch"], ["−38%", "cost per order"]], text: "A 14,000 m² fulfilment centre that was missing same-day cut-off every peak now clears 46,000 orders a day with the same building." },
  { place: "Ogun — Beverage FMCG", title: "Shuttle deep-lane store for finished goods", metrics: [["9,600", "pallet positions"], ["−57%", "forklift movements"], ["14 mo", "payback"]], text: "Deep-lane shuttles replaced drive-in racking, ending product damage from forklift strikes and freeing a third of the warehouse floor." },
  { place: "Enugu — Pharmaceutical distribution", title: "VLM + WMS with full batch traceability", metrics: [["99.98%", "pick accuracy"], ["−72%", "floor space for spares"], ["100%", "FEFO compliance"]], text: "A regional pharma distributor serving the South-East now picks with scan-verified FEFO and passes audits with a single report." },
];

const TESTIMONIALS = [
  { quote: "We were quoted by two European suppliers who wanted us to fly their engineers in for every fault. StoreBotics installed in five months and their Enugu team is on site the same day we call.", name: "Operations Director", org: "FMCG manufacturer, Ogun State" },
  { quote: "Peak season used to mean 200 temporary staff and still missing cut-off. Last December we shipped triple the orders with the team we already had.", name: "Head of Fulfilment", org: "E-commerce retailer, Lagos" },
  { quote: "The ROI model they showed us before signing is the number we actually hit. That almost never happens with capital equipment.", name: "Supply Chain Manager", org: "Pharmaceutical distributor, Enugu" },
];

const FAQS = [
  { q: "How much does an automated warehouse cost?", a: "A single vertical lift module starts around ₦48M installed; a full AS/RS with cranes, racking and software typically runs ₦185M–₦640M depending on height and pallet positions. Every proposal is fixed-price after the audit, and the calculator above gives a realistic first estimate." },
  { q: "Can you install while our warehouse keeps operating?", a: "Usually, yes. We phase installation aisle by aisle and commission in sections, so receiving and dispatch continue. Where a full shutdown is unavoidable, we schedule it around your quietest period and say so up front." },
  { q: "What happens when something breaks?", a: "Every system reports faults to our support desk automatically. Most issues are diagnosed remotely; for critical faults our SLA is a 4-hour engineer response, with spare parts for cranes, shuttles and conveyors stocked in Enugu and Lagos." },
  { q: "Do you work outside Nigeria?", a: "Yes — we serve clients across West Africa (Ghana, Côte d'Ivoire, Cameroon, Senegal) and support Nigerian groups' operations further afield. Design, software and project management run from Enugu." },
  { q: "Will the software connect to our ERP?", a: "SB WMS ships with connectors for SAP, Oracle and Microsoft Dynamics, plus a documented REST API for in-house systems. Orders, stock levels and dispatch confirmations sync in real time." },
  { q: "How long until the system pays for itself?", a: "Most projects pay back in 18–36 months from labour, space and accuracy savings. Cold-chain and high-rent Lagos sites are often faster. The audit report shows the payback calculation line by line before you commit." },
];

/* ---------------- helpers ---------------- */

const fmt = (n: number) => Math.round(n).toLocaleString("en-NG");
const naira = (n: number) =>
  n >= 1e9 ? `₦${(n / 1e9).toFixed(2)}bn` : n >= 1e6 ? `₦${(n / 1e6).toFixed(1)}M` : `₦${fmt(n)}`;

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || body.error) {
    throw new Error((body && body.error) || `Request failed (${res.status})`);
  }
  return body.data;
}

/* ---------------- app ---------------- */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<Category>("All");
  const [industry, setIndustry] = useState(0);
  const [step, setStep] = useState(0);
  const [testi, setTesti] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [quote, setQuote] = useState<Record<string, number>>({});

  // calculator
  const [size, setSize] = useState(6000);
  const [pallets, setPallets] = useState(4000);
  const [orders, setOrders] = useState(2500);
  const [labour, setLabour] = useState(18); // ₦M / month

  const calc = useMemo(() => {
    const spaceSavedPct = Math.min(62, 34 + pallets / 900);
    const spaceSaved = (size * spaceSavedPct) / 100;
    const rentSavingYr = spaceSaved * 42000; // ₦/m²/yr industrial rent equivalent
    const labourSavingYr = labour * 1e6 * 12 * 0.46;
    const errorSavingYr = orders * 365 * 0.011 * 3800;
    const annualSaving = rentSavingYr + labourSavingYr + errorSavingYr;
    const capex = 60e6 + pallets * 42000 + orders * 26000;
    const paybackMonths = Math.max(6, (capex / annualSaving) * 12);
    const throughputGain = Math.min(3.6, 1.7 + orders / 6500);
    return { spaceSavedPct, spaceSaved, annualSaving, capex, paybackMonths, throughputGain, labourSavingYr, rentSavingYr, errorSavingYr };
  }, [size, pallets, orders, labour]);

  // enquiry form
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", location: "", message: "" });
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");
  const [sentRef, setSentRef] = useState("");
  const [enquiryCount, setEnquiryCount] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await api("records.list", { collection: "enquiries" });
        if (data && Array.isArray(data.records)) setEnquiryCount(data.records.length);
      } catch {
        /* enquiry store unavailable in preview — form still validates */
      }
    })();
  }, []);

  const quoteItems = PRODUCTS.filter((p) => quote[p.id]);
  const quoteCount = Object.values(quote).reduce((a, b) => a + b, 0);

  const toggleQuote = (id: string) =>
    setQuote((q) => {
      const next = { ...q };
      if (next[id]) delete next[id]; else next[id] = 1;
      return next;
    });
  const setQty = (id: string, qty: number) =>
    setQuote((q) => {
      const next = { ...q };
      if (qty <= 0) delete next[id]; else next[id] = Math.min(99, qty);
      return next;
    });

  async function submitEnquiry() {
    setFormError("");
    if (!form.name.trim() || !form.company.trim()) return setFormError("Please add your name and company.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return setFormError("Please add a valid work email so we can reply.");
    if (!form.phone.trim()) return setFormError("Please add a phone number for the follow-up call.");
    setSending(true);
    try {
      const record = await api("records.create", {
        collection: "enquiries",
        value: {
          ...form,
          products: quoteItems.map((p) => ({ id: p.id, name: p.name, qty: quote[p.id] })),
          calculator: { warehouseSqm: size, palletPositions: pallets, ordersPerDay: orders, labourMonthlyNgnM: labour, paybackMonths: Math.round(calc.paybackMonths) },
          submittedAt: new Date().toISOString(),
        },
      });
      setSentRef(String(record?.id ?? "").slice(0, 8).toUpperCase() || "RECEIVED");
      setEnquiryCount((c) => (c === null ? c : c + 1));
    } catch {
      setFormError("We couldn't save your enquiry just now. Please try again, or email sales@storebotics.ng and we'll pick it up from there.");
    } finally {
      setSending(false);
    }
  }

  const nav = [
    ["Solutions", "#solutions"], ["Transport", "#transport"], ["Products", "#products"], ["Industries", "#industries"],
    ["ROI Calculator", "#calculator"], ["Projects", "#projects"], ["Contact", "#contact"],
  ] as const;

  const slider = (
    label: string, value: number, set: (n: number) => void,
    min: number, max: number, stepSize: number, display: string,
  ) => (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm font-semibold text-[var(--ink)]">{label}</label>
        <span className="mono text-base font-semibold text-[var(--orange-dark)]">{display}</span>
      </div>
      <input
        type="range" aria-label={label} min={min} max={max} step={stepSize} value={value}
        onChange={(e) => set(Number(e.target.value))}
        style={{ ["--fill" as string]: `${((value - min) / (max - min)) * 100}%` }}
        className="mt-2"
      />
      <div className="mono mt-1 flex justify-between text-[11px] text-[var(--muted)]">
        <span>{fmt(min)}</span><span>{fmt(max)}</span>
      </div>
    </div>
  );

  const inputCls = "w-full rounded-lg border border-[var(--line)] bg-white px-3.5 py-2.5 text-[15px] text-[var(--ink)] outline-none focus:border-[var(--orange)] focus:ring-2 focus:ring-orange-100";

  return (
    <div
      data-safe-area-inset-root="true"
      className="min-h-screen overflow-x-clip bg-[var(--paper)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* ---------- header ---------- */}
      <header
        data-safe-area-sticky-top="true"
        className="sticky z-40 border-b border-white/10 bg-[#060d16]/95 text-white shadow-lg shadow-black/40 backdrop-blur"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-[var(--orange)]"><Forklift size={20} strokeWidth={2.4} /></span>
            <span className="leading-none">
              <span className="block text-[17px] font-black tracking-tight">STOREBOTICS</span>
              <span className="mono block text-[10px] tracking-[0.18em] text-slate-300">SYSTEMS LTD · ENUGU</span>
            </span>
          </a>
          <nav className="ml-auto hidden items-center gap-5 lg:flex" aria-label="Main">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-semibold text-slate-200 transition hover:text-white">{label}</a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a href="#contact" className="relative hidden items-center gap-2 rounded-lg border border-white/25 px-3 py-2 text-sm font-semibold sm:flex">
              <ClipboardCheck size={16} /> Quote list
              {quoteCount > 0 && (
                <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--orange)] px-1 text-[11px] font-bold">{quoteCount}</span>
              )}
            </a>
            <a href="#contact" className="rounded-lg bg-[var(--orange)] px-4 py-2 text-sm font-bold transition hover:bg-[var(--orange-dark)]">Get a Quote</a>
            <button type="button" aria-label="Toggle menu" onClick={() => setMenuOpen((o) => !o)} className="rounded-lg border border-white/25 p-2 lg:hidden">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile">
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block py-2.5 text-[15px] font-semibold text-slate-100">{label}</a>
            ))}
          </nav>
        )}
      </header>

      {/* ---------- hero ---------- */}
      <section id="top" className="relative bg-[#060d16] text-white">
        <img src={heroUrl} alt="Dark charcoal and navy automated warehouse at dusk with warm amber linear lighting along tall racking, polished concrete reflections and an AGV" className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.94] contrast-[1.06]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#040a12]/95 via-[#040a12]/72 to-[#040a12]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040a12]/85 via-transparent to-[#040a12]/35" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-amber-200/25 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-24">
          <p className="mono text-xs font-medium tracking-[0.22em] text-amber-200/90">AUTOMATED STORAGE SYSTEMS · WEST AFRICA &amp; BEYOND</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.1rem,6vw,4.1rem)] font-extrabold leading-[1.05] tracking-tight text-[#f5f1e8]">
            Your warehouse, storing and picking itself.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] font-light leading-relaxed text-slate-200/95 sm:text-lg">
            StoreBotics designs, manufactures and supports AS/RS cranes, shuttles, sortation lines and
            warehouse software from Enugu — so Nigerian and West African operations get world-class
            automation with engineers who can actually reach the site.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg bg-[var(--orange)] px-6 py-3.5 font-bold transition hover:bg-[var(--orange-dark)]">
              Get a Quote <ArrowRight size={18} />
            </a>
            <a href="#calculator" className="inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-6 py-3.5 font-bold backdrop-blur transition hover:bg-white/20">
              <Calculator size={18} /> Estimate your ROI
            </a>
          </div>
          <dl className="mt-12 grid max-w-3xl grid-cols-3 gap-4 border-t border-white/20 pt-7 sm:gap-8">
            {[["240+", "installations delivered"], ["99.7%", "inventory accuracy"], ["3×", "typical throughput gain"]].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-[clamp(1.6rem,4.5vw,2.6rem)] font-black leading-none text-white">{v}</dd>
                <dd className="mt-1.5 text-[13px] leading-snug text-slate-300">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------- industries ---------- */}
      <section id="industries" className="bg-[var(--navy2)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Trusted across the industries that move West Africa</h2>
            <p className="mono text-xs tracking-widest text-slate-400">SELECT AN INDUSTRY</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {INDUSTRIES.map((ind, i) => (
              <button
                key={ind.name} type="button" onClick={() => setIndustry(i)} aria-pressed={industry === i}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                  industry === i ? "border-[var(--orange)] bg-[var(--orange)] text-white" : "border-white/25 text-slate-200 hover:border-white/60"
                }`}
              >
                <ind.icon size={16} /> {ind.name}
              </button>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/12 bg-white/5 p-5 sm:flex-row sm:items-center sm:p-6">
            <p className="flex-1 text-[16px] leading-relaxed text-slate-100">
              <strong className="text-white">{INDUSTRIES[industry].name}: </strong>{INDUSTRIES[industry].line}
            </p>
            <p className="shrink-0 rounded-xl bg-[var(--orange)] px-5 py-3 text-center">
              <span className="block text-xl font-black leading-none">{INDUSTRIES[industry].metric}</span>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- solutions ---------- */}
      <section id="solutions" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">Solutions</h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[var(--muted)]">
          Six building blocks, combined to fit your building and your order profile — never sold as a
          one-size-fits-all package.
        </p>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((s) => (
            <article key={s.name} className="group rounded-2xl border border-[var(--line)] bg-white p-6 transition hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-xl hover:shadow-slate-900/8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[var(--navy)] text-orange-400 transition group-hover:bg-[var(--orange)] group-hover:text-white">
                <s.icon size={24} />
              </span>
              <h3 className="mt-4 text-lg font-extrabold leading-snug text-[var(--navy)]">{s.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">{s.benefit}</p>
              <p className="mono mt-4 border-t border-dashed border-[var(--line)] pt-3 text-[12.5px] font-medium text-[var(--orange-dark)]">{s.spec}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- transport ---------- */}
      <section id="transport" className="bg-[var(--navy)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Transport</h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-slate-300">
            Six ways to move goods without tying up people — on the floor, on rails, on conveyors or
            overhead. Each one is shown as installed, and each can join your quote list.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.filter((p) => p.cat === "Transport").map((p) => {
              const inQuote = Boolean(quote[p.id]);
              return (
                <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0f1e2e]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[var(--navy2)]">
                    <img src={p.img} alt={p.imgAlt} className={`h-full w-full object-cover ${p.imgPos ?? "object-center"}`} loading="lazy" />
                    {p.tag && <span className="absolute left-3 top-3 rounded-full bg-[var(--orange)] px-2.5 py-1 text-[11px] font-bold text-white">{p.tag}</span>}
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-extrabold leading-snug">{p.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-300">{p.blurb}</p>
                    <dl className="mono mt-4 space-y-1.5 border-t border-dashed border-white/15 pt-3 text-[12.5px]">
                      <div className="flex justify-between gap-3"><dt className="text-slate-400">Capacity</dt><dd className="text-right font-medium">{p.capacity}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-slate-400">Throughput</dt><dd className="text-right font-medium">{p.throughput}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-slate-400">Footprint</dt><dd className="text-right font-medium">{p.footprint}</dd></div>
                    </dl>
                    <p className="mt-4 text-[15px] font-extrabold">{p.price}</p>
                    <button
                      type="button" onClick={() => toggleQuote(p.id)} aria-pressed={inQuote}
                      className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                        inQuote ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-[var(--orange)] text-white hover:bg-[var(--orange-dark)]"
                      }`}
                    >
                      {inQuote ? <><Check size={16} /> On your quote list</> : <><Plus size={16} /> Request Quote</>}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- products ---------- */}
      <section id="products" className="bg-[var(--steel)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">Products</h2>
              <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[var(--muted)]">
                Indicative installed pricing for Nigerian sites. Add items to your quote list and we will
                price the exact configuration after a free audit.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product category">
              {(["All", "Storage", "Transport", "Software"] as Category[]).map((c) => (
                <button
                  key={c} type="button" role="tab" aria-selected={filter === c} onClick={() => setFilter(c)}
                  className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                    filter === c ? "bg-[var(--navy)] text-white" : "bg-white text-[var(--muted)] hover:text-[var(--navy)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PRODUCTS.filter((p) => filter === "All" || p.cat === filter).map((p) => {
              const inQuote = Boolean(quote[p.id]);
              return (
                <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-white shadow-sm">
                  {p.img ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--navy)]">
                      <img src={p.img} alt={p.imgAlt} className={`h-full w-full object-cover ${p.imgPos ?? "object-center"}`} loading="lazy" />
                      {p.tag && <span className="absolute left-3 top-3 rounded-full bg-[var(--orange)] px-2.5 py-1 text-[11px] font-bold text-white">{p.tag}</span>}
                    </div>
                  ) : (
                    <div className="relative flex aspect-[4/3] items-end bg-gradient-to-br from-[var(--navy3)] to-[var(--navy)] p-4">
                      <span className="mono text-[11px] tracking-[0.2em] text-orange-300">{p.cat.toUpperCase()}</span>
                      <Gauge className="absolute right-4 top-4 text-white/25" size={44} />
                      {p.tag && <span className="absolute left-3 top-3 rounded-full bg-[var(--orange)] px-2.5 py-1 text-[11px] font-bold text-white">{p.tag}</span>}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[17px] font-extrabold leading-snug text-[var(--navy)]">{p.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">{p.blurb}</p>
                    <dl className="mono mt-4 space-y-1.5 border-t border-dashed border-[var(--line)] pt-3 text-[12.5px]">
                      <div className="flex justify-between gap-3"><dt className="text-[var(--muted)]">Capacity</dt><dd className="text-right font-medium">{p.capacity}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-[var(--muted)]">Throughput</dt><dd className="text-right font-medium">{p.throughput}</dd></div>
                      <div className="flex justify-between gap-3"><dt className="text-[var(--muted)]">Footprint</dt><dd className="text-right font-medium">{p.footprint}</dd></div>
                    </dl>
                    <p className="mt-4 text-[15px] font-extrabold text-[var(--navy)]">{p.price}</p>
                    <button
                      type="button" onClick={() => toggleQuote(p.id)} aria-pressed={inQuote}
                      className={`mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                        inQuote ? "bg-emerald-600 text-white hover:bg-emerald-700" : "bg-[var(--orange)] text-white hover:bg-[var(--orange-dark)]"
                      }`}
                    >
                      {inQuote ? <><Check size={16} /> On your quote list</> : <><Plus size={16} /> Request Quote</>}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          {quoteCount > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl bg-[var(--navy)] px-5 py-4 text-white">
              <p className="font-semibold">{quoteCount} item{quoteCount === 1 ? "" : "s"} on your quote list</p>
              <a href="#contact" className="ml-auto inline-flex items-center gap-2 rounded-lg bg-[var(--orange)] px-5 py-2.5 text-sm font-bold hover:bg-[var(--orange-dark)]">
                Send enquiry <ArrowRight size={16} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* ---------- ROI calculator ---------- */}
      <section id="calculator" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">ROI &amp; storage calculator</h2>
        <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[var(--muted)]">
          Drag the sliders to match your operation. Estimates use Nigerian industrial rents, typical
          labour savings and our installed project costs — the audit refines them to your building.
        </p>
        <div className="mt-9 grid gap-5 lg:grid-cols-5">
          <div className="space-y-7 rounded-2xl border border-[var(--line)] bg-white p-6 sm:p-8 lg:col-span-3">
            {slider("Warehouse size", size, setSize, 1000, 30000, 250, `${fmt(size)} m²`)}
            {slider("Pallet positions needed", pallets, setPallets, 500, 20000, 250, fmt(pallets))}
            {slider("Orders per day", orders, setOrders, 200, 20000, 100, fmt(orders))}
            {slider("Monthly warehouse labour cost", labour, setLabour, 2, 120, 1, `₦${labour}M / month`)}
            <p className="flex items-start gap-2 text-[13px] leading-relaxed text-[var(--muted)]">
              <Zap size={15} className="mt-0.5 shrink-0 text-[var(--orange)]" />
              Your calculator figures are attached to your enquiry automatically when you send it below.
            </p>
          </div>
          <div className="rounded-2xl bg-[var(--navy)] p-6 text-white sm:p-8 lg:col-span-2">
            <p className="mono text-[11px] tracking-[0.2em] text-orange-300">ESTIMATED PAYBACK</p>
            <p className="mt-2 text-[clamp(2.4rem,6vw,3.4rem)] font-black leading-none">
              {calc.paybackMonths >= 24
                ? `${(calc.paybackMonths / 12).toFixed(1)} yrs`
                : `${Math.round(calc.paybackMonths)} mo`}
            </p>
            <p className="mt-2 text-sm text-slate-300">on an estimated {naira(calc.capex)} installed system</p>
            <dl className="mt-7 space-y-4 border-t border-white/15 pt-6">
              {[
                ["Floor space saved", `${fmt(calc.spaceSaved)} m² (${Math.round(calc.spaceSavedPct)}%)`],
                ["Throughput gain", `${calc.throughputGain.toFixed(1)}× orders/day`],
                ["Labour saving / year", naira(calc.labourSavingYr)],
                ["Space value / year", naira(calc.rentSavingYr)],
                ["Fewer picking errors / year", naira(calc.errorSavingYr)],
              ].map(([l, v]) => (
                <div key={l} className="flex items-baseline justify-between gap-3">
                  <dt className="text-sm text-slate-300">{l}</dt>
                  <dd className="mono text-right font-semibold">{v}</dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between gap-3 border-t border-white/15 pt-4">
                <dt className="font-bold">Total saving / year</dt>
                <dd className="mono text-lg font-semibold text-orange-300">{naira(calc.annualSaving)}</dd>
              </div>
            </dl>
            <a href="#contact" className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-5 py-3 font-bold hover:bg-[var(--orange-dark)]">
              Get these numbers verified <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* ---------- process ---------- */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">How it works</h2>
          <div className="mt-9 grid gap-2 sm:grid-cols-5">
            {PROCESS.map((s, i) => (
              <button
                key={s.name} type="button" onClick={() => setStep(i)} aria-pressed={step === i}
                className={`rounded-xl border p-4 text-left transition ${
                  step === i ? "border-[var(--orange)] bg-orange-50" : "border-[var(--line)] hover:border-slate-400"
                }`}
              >
                <span className={`mono text-[11px] font-semibold tracking-widest ${step === i ? "text-[var(--orange-dark)]" : "text-[var(--muted)]"}`}>
                  0{i + 1} · {s.time.toUpperCase()}
                </span>
                <span className="mt-1.5 flex items-center gap-2 font-extrabold text-[var(--navy)]"><s.icon size={18} /> {s.name}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-2xl bg-[var(--navy)] p-6 text-white sm:p-8">
            <h3 className="flex items-center gap-2.5 text-xl font-extrabold">
              {(() => { const Icon = PROCESS[step].icon; return <Icon className="text-orange-400" size={24} />; })()}
              {PROCESS[step].name} <span className="mono text-sm font-medium text-slate-400">{PROCESS[step].time}</span>
            </h3>
            <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-slate-200">{PROCESS[step].text}</p>
            <div className="mt-5 flex gap-2">
              <button type="button" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-white/30 px-3.5 py-2 text-sm font-semibold disabled:opacity-35">
                <ChevronLeft size={16} /> Previous
              </button>
              <button type="button" disabled={step === PROCESS.length - 1} onClick={() => setStep((s) => Math.min(PROCESS.length - 1, s + 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--orange)] px-3.5 py-2 text-sm font-bold disabled:opacity-35">
                Next step <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- projects ---------- */}
      <section id="projects" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">Featured projects</h2>
        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {PROJECTS.map((pr) => (
            <article key={pr.title} className="flex flex-col rounded-2xl border border-[var(--line)] bg-white p-6">
              <p className="mono flex items-center gap-1.5 text-[11.5px] font-semibold tracking-widest text-[var(--orange-dark)]">
                <MapPin size={13} /> {pr.place.toUpperCase()}
              </p>
              <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[var(--navy)]">{pr.title}</h3>
              <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[var(--muted)]">{pr.text}</p>
              <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-dashed border-[var(--line)] pt-4">
                {pr.metrics.map(([v, l]) => (
                  <div key={l}>
                    <dd className="text-xl font-black text-[var(--navy)]">{v}</dd>
                    <dt className="mt-0.5 text-[11.5px] leading-tight text-[var(--muted)]">{l}</dt>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        {/* testimonials */}
        <div className="mt-10 rounded-2xl bg-[var(--navy2)] p-6 text-white sm:p-10">
          <Quote className="text-[var(--orange)]" size={30} />
          <blockquote className="mt-4 max-w-3xl text-[clamp(1.15rem,2.6vw,1.6rem)] font-semibold leading-snug">
            “{TESTIMONIALS[testi].quote}”
          </blockquote>
          <p className="mt-5 text-sm text-slate-300">
            <strong className="text-white">{TESTIMONIALS[testi].name}</strong> · {TESTIMONIALS[testi].org}
          </p>
          <div className="mt-6 flex items-center gap-2">
            <button type="button" aria-label="Previous testimonial"
              onClick={() => setTesti((t) => (t - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="rounded-lg border border-white/30 p-2.5 hover:bg-white/10"><ChevronLeft size={18} /></button>
            <button type="button" aria-label="Next testimonial"
              onClick={() => setTesti((t) => (t + 1) % TESTIMONIALS.length)}
              className="rounded-lg border border-white/30 p-2.5 hover:bg-white/10"><ChevronRight size={18} /></button>
            <span className="mono ml-2 text-xs text-slate-400">{testi + 1} / {TESTIMONIALS.length}</span>
          </div>
        </div>
      </section>

      {/* ---------- quote / contact ---------- */}
      <section id="contact" className="bg-[var(--steel)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">Request a quote</h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-[var(--muted)]">
            Tell us about your operation and we will reply within one working day with next steps and a
            date for your free site audit.
            {enquiryCount !== null && enquiryCount > 0 && (
              <> {enquiryCount} enquir{enquiryCount === 1 ? "y" : "ies"} received through this site so far.</>
            )}
          </p>

          {sentRef ? (
            <div className="mt-9 max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 p-7">
              <BadgeCheck className="text-emerald-600" size={36} />
              <h3 className="mt-3 text-2xl font-black text-[var(--navy)]">Enquiry received</h3>
              <p className="mt-2 leading-relaxed text-[var(--muted)]">
                Thank you, {form.name.split(" ")[0]}. Your reference is{" "}
                <span className="mono font-semibold text-[var(--navy)]">{sentRef}</span>. A StoreBotics
                engineer — not a call centre — will contact {form.company} within one working day.
              </p>
              <button type="button"
                onClick={() => { setSentRef(""); setForm({ name: "", company: "", email: "", phone: "", location: "", message: "" }); setQuote({}); }}
                className="mt-5 rounded-lg bg-[var(--navy)] px-5 py-2.5 text-sm font-bold text-white">
                Send another enquiry
              </button>
            </div>
          ) : (
            <div className="mt-9 grid gap-5 lg:grid-cols-5">
              {/* basket */}
              <div className="rounded-2xl bg-[var(--navy)] p-6 text-white lg:col-span-2">
                <h3 className="flex items-center gap-2 text-lg font-extrabold"><ClipboardCheck size={20} className="text-orange-400" /> Your quote list</h3>
                {quoteItems.length === 0 ? (
                  <div className="mt-4">
                    <p className="text-[15px] leading-relaxed text-slate-300">
                      Nothing selected yet — that's fine. Describe your warehouse in the message and we will
                      recommend a configuration, or pick products first:
                    </p>
                    <a href="#products" className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/35 px-4 py-2.5 text-sm font-bold hover:bg-white/10">
                      Browse products <ArrowRight size={15} />
                    </a>
                  </div>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {quoteItems.map((p) => (
                      <li key={p.id} className="rounded-xl bg-white/8 p-3.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold leading-snug">{p.name}</p>
                          <button type="button" aria-label={`Remove ${p.name}`} onClick={() => setQty(p.id, 0)} className="shrink-0 text-slate-400 hover:text-white">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="mono mt-1 text-[12px] text-orange-300">{p.price}</p>
                        <div className="mt-2.5 flex items-center gap-2">
                          <span className="text-xs text-slate-400">Qty</span>
                          <button type="button" aria-label={`Decrease quantity of ${p.name}`} onClick={() => setQty(p.id, quote[p.id] - 1)}
                            className="grid h-7 w-7 place-items-center rounded-md border border-white/30 hover:bg-white/10"><Minus size={14} /></button>
                          <span className="mono w-6 text-center font-semibold">{quote[p.id]}</span>
                          <button type="button" aria-label={`Increase quantity of ${p.name}`} onClick={() => setQty(p.id, quote[p.id] + 1)}
                            className="grid h-7 w-7 place-items-center rounded-md border border-white/30 hover:bg-white/10"><Plus size={14} /></button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mono mt-6 space-y-1.5 border-t border-white/15 pt-4 text-[12.5px] text-slate-300">
                  <p className="flex items-center gap-2"><Timer size={14} className="text-orange-400" /> Reply within 1 working day</p>
                  <p className="flex items-center gap-2"><Truck size={14} className="text-orange-400" /> Free site audit in Nigeria</p>
                  <p className="flex items-center gap-2"><Settings size={14} className="text-orange-400" /> Calculator: {fmt(size)} m² · payback ≈ {Math.round(calc.paybackMonths)} mo</p>
                </div>
              </div>

              {/* form */}
              <div className="rounded-2xl border border-[var(--line)] bg-white p-6 sm:p-8 lg:col-span-3">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="f-name" className="mb-1.5 block text-sm font-semibold">Your name *</label>
                    <input id="f-name" className={inputCls} value={form.name} autoComplete="name"
                      onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Adaeze Okafor" />
                  </div>
                  <div>
                    <label htmlFor="f-company" className="mb-1.5 block text-sm font-semibold">Company *</label>
                    <input id="f-company" className={inputCls} value={form.company} autoComplete="organization"
                      onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company Ltd" />
                  </div>
                  <div>
                    <label htmlFor="f-email" className="mb-1.5 block text-sm font-semibold">Work email *</label>
                    <input id="f-email" type="email" className={inputCls} value={form.email} autoComplete="email"
                      onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.ng" />
                  </div>
                  <div>
                    <label htmlFor="f-phone" className="mb-1.5 block text-sm font-semibold">Phone *</label>
                    <input id="f-phone" type="tel" className={inputCls} value={form.phone} autoComplete="tel"
                      onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+234 …" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-location" className="mb-1.5 block text-sm font-semibold">Warehouse location</label>
                    <input id="f-location" className={inputCls} value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="City, state / country" />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-message" className="mb-1.5 block text-sm font-semibold">About your operation</label>
                    <textarea id="f-message" rows={4} className={`${inputCls} resize-y`} value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="What do you store, how much moves each day, and what is hurting most — space, labour, accuracy, dispatch speed?" />
                  </div>
                </div>
                {formError && (
                  <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{formError}</p>
                )}
                <button type="button" disabled={sending} onClick={submitEnquiry}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--orange)] px-6 py-3.5 font-bold text-white transition hover:bg-[var(--orange-dark)] disabled:opacity-60 sm:w-auto">
                  {sending ? "Sending…" : <>Send quote enquiry <ArrowRight size={17} /></>}
                </button>
                <p className="mt-3 text-[13px] text-[var(--muted)]">No obligation and no purchase — this starts a conversation and a free audit.</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        <h2 className="text-3xl font-black tracking-tight text-[var(--navy)] sm:text-4xl">Questions, answered</h2>
        <div className="mt-8 divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-white">
          {FAQS.map((f, i) => (
            <div key={f.q}>
              <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4.5 py-4 text-left font-bold text-[var(--navy)] sm:px-6">
                {f.q}
                <ChevronDown size={19} className={`shrink-0 text-[var(--orange)] transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
              </button>
              {openFaq === i && <p className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--muted)] sm:px-6">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className="bg-[var(--navy)] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="flex items-center gap-2.5 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-[var(--orange)]"><Forklift size={20} strokeWidth={2.4} /></span>
              <span className="text-[17px] font-black tracking-tight">STOREBOTICS SYSTEMS LTD</span>
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed">
              Automated storage, transport and warehouse software — designed, installed and supported
              from Enugu for Nigeria, West Africa and global clients.
            </p>
          </div>
          <div>
            <h3 className="font-extrabold text-white">Contact</h3>
            <ul className="mt-3 space-y-2.5 text-[15px]">
              <li className="flex gap-2"><MapPin size={17} className="mt-0.5 shrink-0 text-orange-400" /> Plot 14, Industrial Layout, Emene, Enugu, Nigeria</li>
              <li className="flex gap-2"><Phone size={17} className="mt-0.5 shrink-0 text-orange-400" /> <a className="hover:text-white" href="tel:+2348000000000">+234 800 000 0000</a></li>
              <li className="flex gap-2"><Mail size={17} className="mt-0.5 shrink-0 text-orange-400" /> <a className="hover:text-white" href="mailto:sales@storebotics.ng">sales@storebotics.ng</a></li>
              <li className="flex gap-2"><Building2 size={17} className="mt-0.5 shrink-0 text-orange-400" /> Lagos service hub: Apapa Industrial Estate</li>
            </ul>
          </div>
          <div>
            <h3 className="font-extrabold text-white">Hours</h3>
            <ul className="mono mt-3 space-y-2 text-[13.5px]">
              <li className="flex justify-between gap-3"><span>Mon – Fri</span><span className="text-white">8:00 – 17:30 WAT</span></li>
              <li className="flex justify-between gap-3"><span>Saturday</span><span className="text-white">9:00 – 13:00 WAT</span></li>
              <li className="flex justify-between gap-3"><span>Support desk</span><span className="text-orange-300">24 / 7 for clients</span></li>
            </ul>
            <nav className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-semibold" aria-label="Footer">
              {nav.map(([label, href]) => <a key={href} href={href} className="hover:text-white">{label}</a>)}
            </nav>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-7xl px-4 py-4 text-[13px] text-slate-400 sm:px-6">
            © {new Date().getFullYear()} StoreBotics Systems Ltd. Indicative prices exclude VAT and are confirmed after site audit.
          </p>
        </div>
      </footer>
      <SpeedInsights />
    </div>
  );
}
