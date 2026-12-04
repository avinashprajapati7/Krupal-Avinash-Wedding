import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import "./App.css";

// ✏️ Edit all details here
const W = {
  groom: "Avinash",
  bride: "Krupal",
  hosts: "Shaileshbhai & Nitaben",
  brideFamily: "daughter of Shri Rajeshkumar & Smt. Madhuben",
  target: "2027-02-02T20:00:00+05:30",
  day1: { date: "Monday, 1 February 2027", lines: ["B/61, Shivdarshan Society,", "Near Navyug School, Naroda, Ahmedabad"], map: "https://maps.app.goo.gl/RNTw2SgoTgmgqypH7" },
  day2: { date: "Tuesday, 2 February 2027", lines: ["Bagban Party Plot,", "Mansa-Vijapur Road, Mansa, Gandhinagar"], map: "https://maps.app.goo.gl/opxT2perMtU5SvUK8" },
};
// 🖼️ Couple image for the pheras (transparent PNG in /public)
const COUPLE_IMG = "/couple.png";

const ease = [0.22, 1, 0.36, 1];
const Reveal = ({ children, delay = 0, y = 28, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay, ease }}>{children}</motion.div>
);

/* ---------- Ornaments ---------- */
const Mandala = ({ style, className }) => (
  <motion.svg viewBox="-100 -100 200 200" className={`mandala ${className}`} style={style} aria-hidden="true">
    {[92, 72, 40].map((r, i) => <circle key={r} r={r} fill="none" stroke="currentColor" strokeWidth=".4" strokeDasharray={i === 1 ? "1.5 3" : undefined} />)}
    {[...Array(16)].map((_, i) => <path key={i} d="M0 -50 C 10 -62 10 -78 0 -90 C -10 -78 -10 -62 0 -50Z" transform={`rotate(${i * 22.5})`} fill="none" stroke="currentColor" strokeWidth=".5" />)}
    {[...Array(12)].map((_, i) => <path key={i} d="M0 -18 C 6 -26 6 -34 0 -40 C -6 -34 -6 -26 0 -18Z" transform={`rotate(${i * 30})`} fill="currentColor" opacity=".4" />)}
  </motion.svg>
);
const Divider = () => (
  <svg className="divider" viewBox="0 0 200 16" aria-hidden="true">
    <path d="M0 8 H82 M118 8 H200" stroke="currentColor" strokeWidth=".8" /><path d="M100 2 L106 8 L100 14 L94 8Z" fill="currentColor" />
  </svg>
);

/* ---------- Function illustrations ---------- */
/* ---------- Hawan fire (shared) ---------- */
const SvgDefs = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      <linearGradient id="fOuter" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#F7931E" /><stop offset=".6" stopColor="#EE5A1E" /><stop offset="1" stopColor="#C8281C" /></linearGradient>
      <linearGradient id="fMid" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFD24A" /><stop offset="1" stopColor="#FF9A26" /></linearGradient>
      <linearGradient id="fCore" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFF8D8" /><stop offset="1" stopColor="#FFE07A" /></linearGradient>
      <radialGradient id="fGlow"><stop offset="0" stopColor="#FFB347" stopOpacity=".55" /><stop offset="1" stopColor="#FF8A1E" stopOpacity="0" /></radialGradient>
      <filter id="fWobble" x="-30%" y="-20%" width="160%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.05" numOctaves="2" seed="3" result="n">
          <animate attributeName="baseFrequency" dur="4s" values="0.02 0.05;0.03 0.08;0.02 0.05" repeatCount="indefinite" />
        </feTurbulence>
        <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);
const Fire = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse className="glow" cx="0" cy="-26" rx="52" ry="44" fill="url(#fGlow)" />
    <g filter="url(#fWobble)">
      <path className="t t1" d="M-24 -2 C-34 -22 -18 -36 -22 -58 C-8 -46 -2 -28 -10 -6Z" fill="url(#fOuter)" />
      <path className="t t2" d="M24 -2 C34 -20 18 -34 24 -54 C10 -44 4 -26 10 -6Z" fill="url(#fOuter)" />
      <path className="t t3" d="M-18 -2 C-30 -24 -6 -44 -3 -64 C-1 -72 2 -76 4 -84 C12 -58 30 -36 18 -2Z" fill="url(#fOuter)" />
      <path className="t t4" d="M-11 -2 C-18 -20 -3 -34 -1 -52 C1 -58 3 -62 4 -68 C9 -46 18 -24 11 -2Z" fill="url(#fMid)" />
      <path className="t t5" d="M-6 -1 C-9 -12 -1 -20 0 -32 C2 -22 10 -12 6 -1Z" fill="url(#fCore)" />
    </g>
    {[[-14, 0], [10, .9], [0, 1.7], [18, 2.4]].map(([x, d], i) => <circle key={i} className="ember" style={{ animationDelay: `${d}s` }} cx={x} cy="-34" r="1.6" fill="#FFD36B" />)}
    <rect x="-32" y="-9" width="64" height="10" rx="5" fill="#4E3020" transform="rotate(-7 0 -4)" />
    <rect x="-32" y="-9" width="64" height="10" rx="5" fill="#6B4328" transform="rotate(7 0 -4)" />
    <ellipse cx="0" cy="-3" rx="26" ry="3" fill="#FF7A2A" opacity=".85" />
  </g>
);
const Kund = () => (
  <svg viewBox="-60 -112 120 132" className="kund-svg">
    <ellipse cx="0" cy="15" rx="52" ry="6" fill="#000" opacity=".12" />
    <path d="M-48 8 H48 L38 -8 H-38Z" fill="#D9A066" /><path d="M-48 8 H48 V16 H-48Z" fill="#A66A3E" />
    <path d="M-34 -8 H34 L26 -20 H-26Z" fill="#E6B77C" /><path d="M-34 -8 H34 V-3 H-34Z" fill="#B27646" />
    <g transform="translate(0 -17)"><Fire s={1} /></g>
  </svg>
);
const Sparkle = ({ x, y, d = 0 }) => (
  <path className="spark" style={{ animationDelay: `${d}s` }} d={`M${x} ${y - 5} L${x + 1.5} ${y - 1.5} L${x + 5} ${y} L${x + 1.5} ${y + 1.5} L${x} ${y + 5} L${x - 1.5} ${y + 1.5} L${x - 5} ${y} L${x - 1.5} ${y - 1.5}Z`} fill="#C9A24D" />
);
const Kalash = () => (
  <svg viewBox="0 0 160 120" className="art">
    <circle className="halo" cx="80" cy="62" r="50" fill="none" stroke="#B39255" strokeWidth="1" strokeDasharray="2 6" />
    {[-38, -18, 0, 18, 38].map((r, i) => <ellipse key={r} className="leaf" style={{ animationDelay: `${i * 0.3}s` }} cx="80" cy="30" rx="6" ry="16" fill="#7C9B84" transform={`rotate(${r} 80 52)`} />)}
    <circle cx="80" cy="42" r="12" fill="#C98B5A" />
    <path d="M66 54 h28 q16 6 16 24 q0 22 -30 22 q-30 0 -30 -22 q0 -18 16 -24z" fill="#C9A24D" />
    <path d="M62 56 h36" stroke="#B9505A" strokeWidth="4" />
    <text x="80" y="88" textAnchor="middle" fontSize="20" fill="#7A2E3A" fontFamily="Tiro Devanagari Sanskrit">ॐ</text>
    <Sparkle x={30} y={28} /><Sparkle x={132} y={34} d={.5} /><Sparkle x={40} y={96} d={1} /><Sparkle x={128} y={92} d={1.5} />
  </svg>
);
const Hawan = () => (
  <svg viewBox="0 0 160 120" className="art">
    {[0, 1, 2].map((i) => <circle key={i} className="smoke" style={{ animationDelay: `${i * 1.2}s` }} cx={72 + i * 8} cy="50" r="8" fill="#B8AFA6" />)}
    <path d="M20 112 H140 L128 94 H32Z" fill="#C9A24D" /><path d="M36 94 H124 L116 82 H44Z" fill="#A98552" />
    <g transform="translate(80 86)"><Fire s={.85} /></g>
  </svg>
);
const Haldi = () => (
  <svg viewBox="0 0 160 120" className="art">
    {[[40, 80, 0], [118, 74, .8], [84, 70, 1.5], [60, 60, 2.2], [104, 62, .4]].map(([x, y, d], i) => (
      <g key={i} className="rise" style={{ animationDelay: `${d}s` }}><circle cx={x} cy={y} r="6" fill={i % 2 ? "#F29A2E" : "#F5C518"} /><circle cx={x} cy={y} r="2" fill="#B5651D" /></g>
    ))}
    <path d="M36 74 h88 q-4 32 -44 32 q-40 0 -44 -32z" fill="#C9A24D" /><ellipse cx="80" cy="74" rx="44" ry="8" fill="#F2B91A" /><ellipse cx="80" cy="70" rx="26" ry="8" fill="#F8CB3B" />
  </svg>
);
const Garba = () => (
  <svg viewBox="0 0 160 120" className="art">
    <g className="stick s1"><rect x="52" y="14" width="7" height="90" rx="3.5" fill="#C9A24D" /><rect x="52" y="34" width="7" height="6" fill="#B9505A" /><rect x="52" y="78" width="7" height="6" fill="#B9505A" /></g>
    <g className="stick s2"><rect x="101" y="14" width="7" height="90" rx="3.5" fill="#7C9B84" /><rect x="101" y="34" width="7" height="6" fill="#F4E8D4" /><rect x="101" y="78" width="7" height="6" fill="#F4E8D4" /></g>
    <g className="clash"><Sparkle x={80} y={34} /><Sparkle x={70} y={26} d={.1} /><Sparkle x={90} y={28} d={.2} /></g>
  </svg>
);

const VOWS = ["Nourishment", "Strength", "Prosperity", "Happiness", "Family", "Long life together", "Friendship & loyalty"];
const ord = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth", "Seventh"];

/* ---------- Pheras: plays by itself when the section comes into view ---------- */
function Pheras() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const rounds = useMotionValue(0), fire = useMotionValue(0), appear = useMotionValue(0);
  const th = useTransform(rounds, (r) => Math.PI / 2 + r * 2 * Math.PI);
  const left = useTransform(th, (t) => `${50 + 31 * Math.cos(t)}%`);
  const top = useTransform(th, (t) => `${74 + 12 * Math.sin(t)}%`);
  const scale = useTransform(th, (t) => 0.8 + 0.2 * ((Math.sin(t) + 1) / 2));
  const z = useTransform(th, (t) => (Math.sin(t) > 0 ? 3 : 1));
  const flip = useTransform(th, (t) => Math.max(-1, Math.min(1, Math.sin(t) * 4)));
  useMotionValueEvent(rounds, "change", (r) => { setStep(r <= 0.01 ? 0 : Math.min(7, Math.floor(r) + 1)); setDone(r >= 6.99); });
  useEffect(() => {
    if (!inView) return;
    rounds.set(0); fire.set(0); appear.set(0);
    const a = [
      animate(fire, 1, { duration: 1.4, ease }),
      animate(appear, 1, { duration: 1.2, delay: 0.7 }),
      animate(rounds, 7, { duration: 7 * 3.6, delay: 1.8, ease: "linear" }),
    ];
    return () => a.forEach((x) => x.stop());
  }, [inView, run]);
  const petals = [8, 24, 40, 58, 74, 90];

  return (
    <section className="pheras" ref={ref}>
      <p className="kicker">{W.day2.date} · 8:00 PM</p>
      <h2 className="phera-title">Pheras</h2>
      <div className="scene">
        {petals.map((l, i) => <span key={l} className="petal" style={{ left: `${l}%`, animationDelay: `${i * 1.1}s` }} />)}
        <motion.div className="glowfloor" style={{ opacity: fire }} />
        <div className="ring" />
        <motion.div className="agni" style={{ scale: fire, opacity: fire, originY: 1, x: "-50%", y: "-100%" }}><Kund /></motion.div>
        <motion.div className="couple" style={{ left, top, scale, zIndex: z, opacity: appear, x: "-50%", y: "-100%", originY: 1 }}>
          <span className="shadow" />
          <motion.div style={{ scaleX: flip }}><img className="walk" src={COUPLE_IMG} alt="Couple taking pheras" draggable="false" /></motion.div>
        </motion.div>
      </div>
      <div className="caption" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p key={done ? "done" : step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            {done ? <><b>Seven steps, seven promises</b> · together, always</> : step === 0 ? "The sacred fire is lit" : <><b>{ord[step - 1]} phera</b> · {VOWS[step - 1]}</>}
          </motion.p>
        </AnimatePresence>
      </div>
      {done && <button className="replay" onClick={() => setRun((n) => n + 1)}>Watch again</button>}
    </section>
  );
}

/* ---------- Countdown ---------- */
function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const d = Math.max(0, new Date(target).getTime() - now);
  return [["Days", Math.floor(d / 864e5)], ["Hours", Math.floor(d / 36e5) % 24], ["Minutes", Math.floor(d / 6e4) % 60], ["Seconds", Math.floor(d / 1e3) % 60]];
}
function Countdown() {
  const t = useCountdown(W.target);
  return (
    <section className="count">
      <Reveal><p className="kicker">Counting down to the pheras</p></Reveal>
      <Reveal delay={0.15} className="units">
        {t.map(([l, v]) => (
          <div className="unit" key={l}>
            <div className="num"><AnimatePresence mode="wait" initial={false}><motion.span key={v} initial={{ y: "55%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-55%", opacity: 0 }} transition={{ duration: 0.18 }}>{String(v).padStart(2, "0")}</motion.span></AnimatePresence></div>
            <small>{l}</small>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/* ---------- Wax seal + envelope ---------- */
function SealArt() {
  const d = useMemo(() => {
    const pts = [...Array(80)].map((_, i) => { const a = (i / 80) * Math.PI * 2; const r = 50 + Math.sin(a * 5 + 1) * 2.2 + Math.sin(a * 9) * 1.6 + Math.sin(a * 3) * 1.2; return `${(60 + r * Math.cos(a)).toFixed(1)} ${(60 + r * Math.sin(a)).toFixed(1)}`; });
    return `M${pts.join("L")}Z`;
  }, []);
  return (
    <svg viewBox="0 0 120 120">
      <defs>
        <radialGradient id="wax" cx="35%" cy="28%"><stop offset="0" stopColor="#C9534F" /><stop offset=".55" stopColor="#9B2D30" /><stop offset="1" stopColor="#6A1A20" /></radialGradient>
        <filter id="relief" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="b" />
          <feSpecularLighting in="b" surfaceScale="4" specularConstant=".9" specularExponent="22" lightingColor="#ffd9cf" result="s"><feDistantLight azimuth="235" elevation="48" /></feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="si" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="si" /></feMerge>
        </filter>
      </defs>
      <path d={d} fill="url(#wax)" filter="url(#relief)" />
      <circle cx="60" cy="60" r="41" fill="none" stroke="#7E2226" strokeWidth="1.2" opacity=".7" />
      <g filter="url(#relief)" fill="#8C262B" fontFamily="Tiro Devanagari Hindi">
        <circle cx="60" cy="60" r="37" fill="none" stroke="#8C262B" strokeWidth="2.2" />
        <text x="42" y="74" textAnchor="middle" fontSize="38">अ</text>
        <text x="79" y="74" textAnchor="middle" fontSize="38">क</text>
        <circle cx="60" cy="62" r="2.2" />
      </g>
    </svg>
  );
}
function Gate({ onDone }) {
  const [stage, setStage] = useState(0);
  const start = () => {
    if (stage) return;
    setStage(1); setTimeout(() => setStage(2), 500); setTimeout(() => setStage(3), 1300); setTimeout(onDone, 3400);
  };
  const half = (x, r) => ({ animate: stage ? { x, rotate: r, y: 12, opacity: 0 } : {}, transition: { duration: 0.7, ease } });
  return (
    <motion.div className="gate" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.9, ease }}>
      <Mandala className="gm" />
      <div className="env">
        <div className="e-back" />
        <motion.div className="e-card" animate={{ y: stage >= 3 ? "-58%" : "0%" }} transition={{ duration: 1.2, ease }}>
          <i>॥ श्री गणेशाय नमः ॥</i><b>{W.groom}</b><em>weds</em><b>{W.bride}</b>
        </motion.div>
        <div className="e-front" />
        <motion.div className="e-flap" style={{ zIndex: stage >= 3 ? 0 : 4 }} animate={{ rotateX: stage >= 2 ? 180 : 0 }} transition={{ duration: 0.9, ease }} />
        <button className="seal" onClick={start} aria-label="Break the seal and open the invitation">
          <motion.span className="half l" {...half(-34, -16)}><SealArt /></motion.span>
          <motion.span className="half r" {...half(34, 16)}><SealArt /></motion.span>
        </button>
      </div>
      <motion.p className="tap" animate={{ opacity: stage ? 0 : 1 }}>Tap the seal to open</motion.p>
    </motion.div>
  );
}

/* ---------- Page ---------- */
const Event = ({ time, name, Art, i }) => (
  <motion.article className="card" initial={{ opacity: 0, y: 50, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, delay: i * 0.12, ease }}>
    <div className="art-wrap"><Art /></div><p className="time">{time}</p><h3>{name}</h3>
  </motion.article>
);
const Venue = ({ v }) => (
  <address className="venue"><span className="vl">Venue</span>{v.lines.map((l) => <span key={l}>{l}</span>)}<a href={v.map} target="_blank" rel="noreferrer">View on map</a></address>
);

const stagger = { hide: {}, show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } };
const item = { hide: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease } } };

export default function App() {
  const [gate, setGate] = useState(true);
  const { scrollY } = useScroll();
  const spin = useTransform(scrollY, [0, 3000], [0, 120]);
  return (
    <>
      <SvgDefs />
      <AnimatePresence>{gate && <Gate onDone={() => setGate(false)} />}</AnimatePresence>
      <main>
        <section className="hero">
          <Mandala className="ml" style={{ rotate: spin }} /><Mandala className="mr" style={{ rotate: spin }} />
          <motion.div className="inner" variants={stagger} initial="hide" animate={gate ? "hide" : "show"}>
            <motion.p variants={item} className="ganesh">॥ श्री गणेशाय नमः ॥</motion.p>
            <motion.p variants={item} className="shloka">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</motion.p>
            <motion.div variants={item}><Divider /></motion.div>
            <motion.p variants={item} className="small">With the blessings of our elders, the family of<br /><b>{W.hosts}</b><br />joyfully invites you to the wedding of their son</motion.p>
            <motion.h1 variants={item} className="names"><span>{W.groom}</span><em>weds</em><span>{W.bride}</span></motion.h1>
            <motion.p variants={item} className="small">{W.brideFamily}</motion.p>
          </motion.div>
        </section>

        <Countdown />

        <section className="day">
          <div className="wrap">
            <Reveal><h2>Functions &amp; Ceremonies</h2><p className="when">{W.day1.date}</p></Reveal>
            <div className="grid">
              <Event i={0} time="7:30 AM" name="Ganesh Sthapna" Art={Kalash} />
              <Event i={1} time="10:00 AM" name="Gruh Shanti Puja" Art={Hawan} />
              <Event i={2} time="3:30 PM" name="Haldi" Art={Haldi} />
              <Event i={3} time="8:30 PM" name="Ras Garba" Art={Garba} />
            </div>
            <Reveal><Venue v={W.day1} /></Reveal>
          </div>
        </section>

        <section className="day" style={{ padding: 0 }}>
          <div className="wrap">
            <Reveal><h2>Wedding</h2></Reveal>
          </div>
        </section>

        <Pheras />

        <section className="day venue-sec">
          <div className="wrap">
            <Reveal delay={0.15}><Venue v={W.day2} /></Reveal>
          </div>
        </section>

        <footer><Reveal><Divider /><p>With love and blessings,<br />the family of {W.hosts}</p></Reveal></footer>
      </main>
    </>
  );
}
