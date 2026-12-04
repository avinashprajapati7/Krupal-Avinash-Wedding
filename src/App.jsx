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
// 🎵 Put your own copy of the song in /public as sajna.mp3 (not included: it is copyrighted)
const MUSIC = "/sajna.mp3";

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
    <text x="80" y="88" textAnchor="middle" fontSize="20" fill="#7A2E3A" fontFamily="Rozha One">ॐ</text>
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

const ORD_HI = ["पहला", "दूसरा", "तीसरा", "चौथा", "पाँचवाँ", "छठा", "सातवाँ"];
const VOWS_HI = ["अन्न और पोषण", "बल और आरोग्य", "धन और समृद्धि", "सुख और सौहार्द", "परिवार और संतान", "दीर्घ आयु", "मित्रता और निष्ठा"];
const PETAL_COLORS = ["#E8607A", "#C9344F", "#F4A7B5", "#F2A33A", "#FFD27D", "#F7C6D0"];

/* ---------- Rose / flower petal shower (fullscreen) ---------- */
function PetalShower() {
  const petals = useMemo(() => [...Array(80)].map((_, i) => ({
    x: Math.random() * 100, delay: Math.random() * 1.8, dur: 3.2 + Math.random() * 2.8, size: 12 + Math.random() * 16,
    dx: (Math.random() - 0.5) * 240, rot: 360 + Math.random() * 540, c: PETAL_COLORS[i % PETAL_COLORS.length], round: i % 3 === 0,
  })), []);
  return (
    <div className="shower" aria-hidden="true">
      {petals.map((p, i) => (
        <i key={i} style={{ left: `${p.x}%`, width: p.size, height: p.size * 1.25, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s`, "--dx": `${p.dx}px`, "--rot": `${p.rot}deg`,
          borderRadius: p.round ? "50% 50% 50% 0 / 60% 60% 40% 40%" : "80% 0 80% 0", background: `radial-gradient(circle at 30% 25%, rgba(255,255,255,.55), transparent 40%), ${p.c}` }} />
      ))}
    </div>
  );
}

/* ---------- Fireworks + confetti finale (canvas) ---------- */
function Fireworks({ run }) {
  const cv = useRef(null);
  useEffect(() => {
    if (!run) return;
    const c = cv.current, ctx = c.getContext("2d"), r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
    c.width = r.width * d; c.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const W = r.width, H = r.height, cols = ["#FFD36B", "#F2A33A", "#FF7A93", "#E8607A", "#FFF1C1", "#9FE0B8", "#F7C6D0"];
    const pick = () => cols[(Math.random() * cols.length) | 0];
    const parts = [], rockets = [], conf = [];
    const t0 = performance.now(); let last = t0, next = 0, raf;
    const burst = (x, y) => {
      const a1 = pick(), a2 = pick();
      for (let i = 0; i < 80; i++) { const a = (Math.PI * 2 * i) / 80, sp = 1.2 + Math.random() * 3.4; parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, dec: 0.009 + Math.random() * 0.01, c: i % 3 ? a1 : a2, s: 1.4 + Math.random() * 1.6 }); }
    };
    const tick = (now) => {
      const k = Math.min(2, (now - last) / 16.7), el = now - t0; last = now;
      ctx.clearRect(0, 0, W, H);
      if (el < 7500 && now > next) { rockets.push({ x: W * (0.12 + Math.random() * 0.76), y: H, ty: H * (0.1 + Math.random() * 0.32), v: 6 + Math.random() * 2.5 }); next = now + 380 + Math.random() * 480; }
      if (el < 8000 && Math.random() < 0.5) conf.push({ x: Math.random() * W, y: -10, vy: 1.2 + Math.random() * 1.6, sw: Math.random() * 6, a: Math.random() * 6, c: pick(), w: 5 + Math.random() * 5 });
      ctx.globalCompositeOperation = "source-over";
      for (let i = conf.length - 1; i >= 0; i--) {
        const q = conf[i]; q.y += q.vy * k; q.a += 0.08 * k; q.x += Math.sin(q.a) * 0.8 * k;
        if (q.y > H + 10) { conf.splice(i, 1); continue; }
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.a); ctx.fillStyle = q.c; ctx.globalAlpha = 0.9; ctx.fillRect(-q.w / 2, -2, q.w, 4); ctx.restore();
      }
      ctx.globalCompositeOperation = "lighter";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const q = rockets[i]; q.y -= q.v * k; ctx.globalAlpha = 0.9; ctx.fillStyle = "#FFE9A8"; ctx.fillRect(q.x - 1, q.y, 2, 12);
        if (q.y <= q.ty) { burst(q.x, q.y); rockets.splice(i, 1); }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const q = parts[i]; q.vy += 0.035 * k; q.vx *= 0.992; q.x += q.vx * k; q.y += q.vy * k; q.life -= q.dec * k;
        if (q.life <= 0) { parts.splice(i, 1); continue; }
        ctx.globalAlpha = q.life; ctx.fillStyle = q.c; ctx.beginPath(); ctx.arc(q.x, q.y, q.s, 0, 7); ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (el < 9500 || parts.length || rockets.length || conf.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); };
  }, [run]);
  return <canvas ref={cv} className="fx" aria-hidden="true" />;
}

/* ---------- Pheras: plays by itself when the section comes into view ---------- */
function Pheras() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [finale, setFinale] = useState(false);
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
    setFinale(false); rounds.set(0); fire.set(0); appear.set(0);
    const a = [
      animate(fire, 1, { duration: 1.4, ease }),
      animate(appear, 1, { duration: 1.2, delay: 0.7 }),
      animate(rounds, 7, { duration: 7 * 3.6, delay: 1.8, ease: "linear" }),
    ];
    return () => a.forEach((x) => x.stop());
  }, [inView, run]);
  useEffect(() => {
    if (!done) return;
    setFinale(true);
    const t = setTimeout(() => setFinale(false), 10500);
    return () => clearTimeout(t);
  }, [done]);
  const petals = [8, 24, 40, 58, 74, 90];

  return (
    <section className={`pheras ${finale ? "night" : ""}`} ref={ref}>
      <motion.div className="sky" animate={{ opacity: finale ? 1 : 0 }} transition={{ duration: 1 }} />
      <Fireworks run={finale} />
      <p className="kicker">{W.day2.date} · 8:00 PM</p>
      <AnimatePresence mode="wait">
        <motion.h2 key={finale ? "hi" : "en"} className={`phera-title ${finale ? "hi" : ""}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          {finale ? "शुभ विवाह" : "Pheras"}
        </motion.h2>
      </AnimatePresence>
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
      <div className="caption hi-text" lang="hi" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p key={done ? "done" : step} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            {done ? <b>सात फेरे, सात वचन</b> : step === 0 ? "पावन अग्नि प्रज्वलित हुई" : <><b>{ORD_HI[step - 1]} फेरा</b> · {VOWS_HI[step - 1]}</>}
          </motion.p>
        </AnimatePresence>
      </div>
      {done && !finale && <button className="replay" lang="hi" onClick={() => setRun((n) => n + 1)}>फिर से देखें</button>}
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
      <g filter="url(#relief)" fill="#8C262B" fontFamily="Rozha One">
        <circle cx="60" cy="60" r="37" fill="none" stroke="#8C262B" strokeWidth="2.2" />
        <text x="42" y="74" textAnchor="middle" fontSize="38">अ</text>
        <text x="79" y="74" textAnchor="middle" fontSize="38">क</text>
        <circle cx="60" cy="62" r="2.2" />
      </g>
    </svg>
  );
}
function Gate({ onStart, onDone }) {
  const [stage, setStage] = useState(0);
  const start = () => {
    if (stage) return;
    onStart(); setStage(1);
    setTimeout(() => setStage(2), 700); setTimeout(() => setStage(3), 1500); setTimeout(onDone, 3700);
  };
  const bits = useMemo(() => [...Array(22)].map((_, i) => { const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3, d = 90 + Math.random() * 150; return { x: Math.cos(a) * d, y: Math.sin(a) * d - 60, r: (Math.random() - 0.5) * 540, c: PETAL_COLORS[i % PETAL_COLORS.length], s: 10 + Math.random() * 10 }; }), []);
  return (
    <motion.div className="gate" exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.9, ease }}>
      <Mandala className="gm" />
      <div className="env">
        <div className="e-back" />
        <motion.div className="e-card" animate={{ y: stage >= 3 ? "-58%" : "0%" }} transition={{ duration: 1.2, ease }}>
          <i lang="hi">॥ श्री गणेशाय नमः ॥</i><b>{W.groom}</b><em>weds</em><b>{W.bride}</b>
        </motion.div>
        <div className="e-front" />
        <motion.div className="e-flap" style={{ zIndex: stage >= 3 ? 0 : 4 }} animate={{ rotateX: stage >= 2 ? 180 : 0 }} transition={{ duration: 0.9, ease }} />
        <button className={`seal ${stage ? "popped" : ""}`} onClick={start} aria-label="Open the invitation">
          <motion.span className="half" animate={stage ? { scale: [1, 1.15, 0.2], opacity: [1, 1, 0], rotate: [0, -8, 14] } : {}} transition={{ duration: 0.7, ease }}><SealArt /></motion.span>
          {stage > 0 && bits.map((b, i) => <motion.i key={i} className="bit" style={{ width: b.s, height: b.s * 1.3, background: b.c }} initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }} animate={{ x: b.x, y: b.y + 120, scale: 1, opacity: 0, rotate: b.r }} transition={{ duration: 1.5, ease: [0.2, 0.8, 0.3, 1] }} />)}
        </button>
      </div>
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
  const [shower, setShower] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hasMusic, setHasMusic] = useState(true);
  const audio = useRef(null);
  const startShow = () => {
    setShower(true); setTimeout(() => setShower(false), 8500);
    const a = audio.current; if (a) { a.volume = 0.7; a.play().then(() => setPlaying(true)).catch(() => {}); }
  };
  const toggleMusic = () => { const a = audio.current; if (!a) return; if (a.paused) { a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); } };
  const { scrollY } = useScroll();
  const spin = useTransform(scrollY, [0, 3000], [0, 120]);
  return (
    <>
      <SvgDefs />
      <audio ref={audio} src={MUSIC} loop preload="auto" onError={() => setHasMusic(false)} />
      {shower && <PetalShower />}
      <AnimatePresence>{gate && <Gate onStart={startShow} onDone={() => setGate(false)} />}</AnimatePresence>
      {!gate && hasMusic && (
        <button className={`music ${playing ? "on" : ""}`} onClick={toggleMusic} aria-label={playing ? "Pause music" : "Play music"}>
          {playing ? <span className="eq"><i /><i /><i /><i /></span> : <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>}
        </button>
      )}
      <main>
        <section className="hero">
          <Mandala className="ml" style={{ rotate: spin }} /><Mandala className="mr" style={{ rotate: spin }} />
          <motion.div className="inner" variants={stagger} initial="hide" animate={gate ? "hide" : "show"}>
            <motion.p variants={item} className="ganesh" lang="hi">॥ श्री गणेशाय नमः ॥</motion.p>
            <motion.p variants={item} className="shloka" lang="hi">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥</motion.p>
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
