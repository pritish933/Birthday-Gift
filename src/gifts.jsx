import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import nowPhoto from './assets/shagun_now.png';

/* ═══════════════════════════════════════
   GIFTS SELECTION SCREEN
═══════════════════════════════════════ */
export function GiftsPhase({ onSelect, openedGifts = new Set() }) {
  const gifts = [
    { id: 'starmap', emoji: '🌌', label: 'Star Map', sub: 'The sky on your birthday' },
    { id: 'newspaper', emoji: '🗞️', label: 'Birthday Newspaper', sub: 'Breaking news: You\'re amazing' },
    { id: 'minigame', emoji: '🎮', label: 'Mini Game', sub: 'Catch the hearts!' },
    { id: 'horoscope', emoji: '🔮', label: 'Horoscope', sub: 'What the stars say about you' },
    { id: 'puzzle', emoji: '🧩', label: 'Photo Puzzle', sub: 'Reveal a surprise photo' },
    { id: 'scratchcard', emoji: '🎫', label: 'Secret Card', sub: 'Scratch to reveal!' },
  ];
  const openedCount = gifts.filter(g => openedGifts.has(g.id)).length;

  return (
    <motion.div
      key="gifts"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      style={{
        position: 'fixed', inset: 0,
        background: 'linear-gradient(135deg, #ffe4f0, #fff0fa, #fce4ec)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '1.5rem', padding: '1.5rem', overflowY: 'auto', zIndex: 20,
      }}
    >
      {/* Floating petals bg */}
      {['🌸', '🌸', '✨', '🎀', '💫', '🌸'].map((p, i) => (
        <motion.span key={i}
          animate={{ y: ['0vh', '100vh'], x: [0, (i % 2 === 0 ? 20 : -20), 0], opacity: [0, 0.7, 0] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, delay: i * 1.5, ease: 'linear' }}
          style={{ position: 'fixed', top: '-5%', left: `${10 + i * 16}%`, fontSize: '1.5rem', pointerEvents: 'none', zIndex: 0 }}
        >{p}</motion.span>
      ))}

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '0.3rem' }}>🎁</div>
        <h1 style={{
          fontFamily: "'Comic Sans MS','Chalkboard SE',cursive",
          fontSize: 'clamp(1.4rem,4vw,2rem)', color: '#c2185b',
          margin: 0, textShadow: '0 2px 8px rgba(194,24,91,0.2)'
        }}>Your Birthday Gifts!</h1>
        <p style={{ color: '#e91e8c', fontSize: '0.9rem', margin: '0.3rem 0 0', fontStyle: 'italic' }}>
          Pick one to unwrap 🎀
        </p>
        {/* Progress */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
          {gifts.map(g => (
            <motion.span key={g.id}
              animate={openedGifts.has(g.id) ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.3 }}
              style={{ fontSize: '0.8rem', opacity: openedGifts.has(g.id) ? 1 : 0.3 }}
            >✅</motion.span>
          ))}
        </div>
        {openedCount > 0 && (
          <p style={{ color: '#c2185b', fontSize: '0.75rem', margin: '0.3rem 0 0', fontWeight: 700 }}>
            {openedCount}/6 gifts opened!
          </p>
        )}
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
        gap: '1rem', maxWidth: '640px', width: '100%',
        position: 'relative', zIndex: 1,
      }}>
        {gifts.map((g, i) => {
          const done = openedGifts.has(g.id);
          return (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.12, type: 'spring', bounce: 0.5 }}
              whileHover={{ scale: 1.07, y: -4, boxShadow: '0 12px 40px rgba(233,30,140,0.25)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(g.id)}
              style={{
                background: done ? 'rgba(233,30,140,0.08)' : 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(12px)',
                border: done ? '2px solid #e91e8c' : '2px solid #ffb7c5',
                borderRadius: '20px',
                padding: '1.2rem 1rem',
                textAlign: 'center',
                cursor: 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
                boxShadow: '0 4px 20px rgba(233,30,140,0.12)',
                position: 'relative',
              }}
            >
              {done && (
                <div style={{ position: 'absolute', top: '8px', right: '10px', fontSize: '0.9rem' }}>✅</div>
              )}
              <motion.div
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
                style={{ fontSize: '2.5rem' }}
              >{g.emoji}</motion.div>
              <div style={{ fontWeight: 800, color: '#c2185b', fontSize: '0.95rem', fontFamily: "'Comic Sans MS',cursive" }}>{g.label}</div>
              <div style={{ fontSize: '0.75rem', color: '#e91e8c', fontStyle: 'italic' }}>{g.sub}</div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}


/* ═══════════════════════════════════════
   STAR MAP
═══════════════════════════════════════ */
export function StarMapPhase({ onBack }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = canvas.offsetWidth || window.innerWidth;
    const H = canvas.height = canvas.offsetHeight || window.innerHeight;

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#050118');
    grad.addColorStop(1, '#120630');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Background stars
    for (let i = 0; i < 220; i++) {
      const x = Math.random() * W, y = Math.random() * H;
      const r = Math.random() * 1.4 + 0.2;
      const a = 0.3 + Math.random() * 0.7;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill();
    }

    // Crescent Moon (top-right area)
    const mx = W * 0.82, my = H * 0.15;
    ctx.save();
    ctx.beginPath(); ctx.arc(mx, my, 36, 0, Math.PI * 2);
    const moonGrad = ctx.createRadialGradient(mx - 8, my - 8, 2, mx, my, 36);
    moonGrad.addColorStop(0, '#fff8dc'); moonGrad.addColorStop(1, '#ffe080');
    ctx.fillStyle = moonGrad; ctx.fill();
    ctx.beginPath(); ctx.arc(mx + 16, my - 8, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#050118'; ctx.fill();
    ctx.restore();

    // Taurus Constellation centred in canvas
    const cx = W * 0.42, cy = H * 0.48;
    const tau = [
      { x: cx, y: cy },        // 0 Aldebaran (eye)
      { x: cx - 55, y: cy + 30 },     // 1
      { x: cx - 90, y: cy + 55 },     // 2
      { x: cx + 30, y: cy - 40 },     // 3
      { x: cx + 70, y: cy - 70 },     // 4 Pleiades side
      { x: cx + 90, y: cy - 50 },     // 5
      { x: cx + 110, y: cy - 80 },     // 6
      { x: cx - 30, y: cy + 20 },     // 7
      { x: cx - 20, y: cy + 60 },     // 8
    ];
    const lines = [[0, 1], [1, 2], [0, 3], [3, 4], [4, 5], [5, 6], [0, 7], [7, 8]];

    // Draw lines
    ctx.strokeStyle = 'rgba(255,200,130,0.35)'; ctx.lineWidth = 1.2;
    lines.forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(tau[a].x, tau[a].y); ctx.lineTo(tau[b].x, tau[b].y); ctx.stroke();
    });

    // Draw constellation stars
    tau.forEach((s, i) => {
      const main = i === 0;
      const r = main ? 5 : 2.8;
      // Glow
      const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, main ? 18 : 10);
      glow.addColorStop(0, main ? 'rgba(255,210,80,0.6)' : 'rgba(255,220,160,0.4)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.beginPath(); ctx.arc(s.x, s.y, main ? 18 : 10, 0, Math.PI * 2);
      ctx.fillStyle = glow; ctx.fill();
      // Core
      ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
      ctx.fillStyle = main ? '#ffd060' : '#ffe8a0'; ctx.fill();
    });

    // Label
    ctx.fillStyle = 'rgba(255,200,120,0.7)';
    ctx.font = `italic ${Math.max(12, W * 0.018)}px Georgia, serif`;
    ctx.fillText('♉ Taurus', cx - 20, cy + 90);
    ctx.fillStyle = 'rgba(255,180,80,0.9)';
    ctx.font = `${Math.max(10, W * 0.014)}px Georgia`;
    ctx.fillText('Aldebaran ★', cx + 8, cy - 10);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: '#050118', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 20, overflow: 'hidden' }}
    >
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

      <div style={{ position: 'absolute', bottom: '2rem', zIndex: 1 }}>
        <motion.button onClick={onBack} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          style={{ background: 'rgba(255,200,100,0.15)', color: '#ffe0a0', border: '1px solid rgba(255,200,100,0.3)', borderRadius: '50px', padding: '0.65rem 2rem', fontSize: '0.95rem', cursor: 'pointer', backdropFilter: 'blur(10px)' }}
        >← Back to Gifts</motion.button>
      </div>
    </motion.div>
  );
}


/* ═══════════════════════════════════════
   BIRTHDAY NEWSPAPER
═══════════════════════════════════════ */
export function NewspaperPhase({ onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: '#e8d5b0', overflowY: 'auto', zIndex: 20, padding: '1rem 0.5rem' }}
    >
      <div className="newspaper-wrap">
        {/* Masthead */}
        <div className="np-masthead">
          <div className="np-meta-row">
            <span>Vol. XXII · No. 132</span>
            <span>Est. 2006</span>
            <span>Price: One Smile 😊</span>
          </div>
          <h1 className="np-title">The Birthday Times</h1>
          <div className="np-dateline">
            Sunday, June 16, 2026 &nbsp;·&nbsp; "All The News That's Fit To Celebrate" &nbsp;·&nbsp; Special Birthday Edition
          </div>
        </div>

        {/* Main headline */}
        <div className="np-headline-block">
          <h2 className="np-headline">
            BIRTHDAY STAR TURNS 20: WORLD CELEBRATES,<br />SCIENTISTS BAFFLED BY HER ENERGY
          </h2>
          <p className="np-subhead">
            "She somehow manages to be both chaotic and the most organised person in the room," say sources close to her
          </p>
        </div>

        {/* Two-column body */}
        <div className="np-body-grid">
          <div>
            <h3 className="np-col-head">Breaking News</h3>
            <p className="np-body-text">
              In what experts are calling "completely expected but still remarkable," our Birthday Star has once again managed
              to make everyone around her smile without even trying. Witnesses report spontaneous happiness outbreaks
              in her vicinity dating back to 2006.
            </p>
            <p className="np-body-text">
              "She walked in and suddenly everything was more fun," said one anonymous source. "We still don't
              understand the physics of it." Researchers at the Institute of Coolness (est. 2006) are investigating.
            </p>
            <p className="np-body-text">
              On the occasion of her 22nd birthday, world leaders have reportedly drafted a joint statement:
              <em> "Please keep being you."</em>
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <img src={nowPhoto} alt="Birthday Star" className="np-photo" />
            <p className="np-caption">Our Birthday Star, pictured here being absolutely iconic. (File photo)</p>
            <div className="np-breakout">
              <div style={{ fontWeight: 900, fontSize: '1.05rem', marginBottom: '0.3rem' }}>📊 Fast Facts</div>
              <ul className="np-facts">
                <li>⭐ Star sign: Gemini ♊</li>
                <li>🌸 Vibe: Immaculate, always</li>
                <li>⚡ Superpower: Making things look easy</li>
                <li>🎂 Candles blown: All of them</li>
                <li>🏆 Title: Birthday Queen 2026</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Three-column footer articles */}
        <div className="np-footer-grid">
          <div>
            <h4 className="np-col-head">🍰 Cake Report</h4>
            <p className="np-body-text" style={{ fontSize: '0.78rem' }}>
              The cake has been confirmed to be extra. All candles lit successfully.
              Blowing them out in one breath is expected, as she always delivers under pressure.
              Dessert analysts predict "maximum deliciousness."
            </p>
          </div>
          <div>
            <h4 className="np-col-head">✨ Horoscope</h4>
            <p className="np-body-text" style={{ fontSize: '0.78rem', fontStyle: 'italic' }}>
              "Today is YOUR day. The stars have been planning this since 2006.
              Expect greatness, fun, and a suspicious amount of cake. Lucky number: 16.
              Lucky colour: every colour you wear."
            </p>
          </div>
          <div>
            <h4 className="np-col-head">📣 Announcement</h4>
            <p className="np-body-text" style={{ fontSize: '0.78rem' }}>
              This newspaper was commissioned by a friend who thinks you deserve the world.
              No returns accepted. Side effects may include smiling, laughing, and feeling very appreciated. 🎀
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="np-footer-bar">
          🎂 "Happy Birthday, Sweetheart! 💕 — From Team Wishberry, with friendship & a lot of fondness" 🎂
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.2rem', paddingBottom: '1rem' }}>
          <button className="np-back-btn" onClick={onBack}>← Back to Gifts</button>
        </div>
      </div>
    </motion.div>
  );
}


/* ═══════════════════════════════════════
   HOROSCOPE
═══════════════════════════════════════ */
export function HoroscopePhase({ onBack }) {
  const [revealed, setRevealed] = useState([]);

  const cards = [
    {
      icon: '💫', color: '#c084fc', title: 'Cosmic Energy',
      text: 'The universe has big plans for you this year. Your Gemini energy brings curiosity and magic — people are drawn to your vibrant, witty personality. 2026 is absolutely YOUR year. ✨'
    },
    {
      icon: '🤝', color: '#f472b6', title: 'Friendships',
      text: 'Your circle is solid gold. The people around you are lucky to have you — loyal, funny, and always there when it matters. Cherish them, because they cherish you even more. 💕'
    },
    {
      icon: '🎓', color: '#60a5fa', title: 'Life & Growth',
      text: 'You\'re growing into someone extraordinary. Every challenge this year becomes a stepping stone. Your Gemini curiosity? That\'s actually your biggest superpower. 🌱'
    },
    {
      icon: '🌸', color: '#f9a8d4', title: 'Joy & Fun',
      text: 'More laughter, more spontaneous adventures, more moments that take your breath away. Say yes to things. The best stories always start with "okay why not." 🎉'
    },
    {
      icon: '🍀', color: '#4ade80', title: 'Lucky Charms',
      text: 'Lucky colour: Pink. Lucky number: 16. Lucky day: Today (obviously). Lucky charm: That one friend who made you this whole birthday surprise. 😌'
    },
  ];

  const toggle = i => setRevealed(r => r.includes(i) ? r.filter(x => x !== i) : [...r, i]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'linear-gradient(160deg,#0f0524,#1e0a4e,#0a0224)', overflowY: 'auto', zIndex: 20 }}
    >
      {/* Stars background */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div key={i}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{ duration: 2 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 5 }}
            style={{
              position: 'absolute', top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2}px`, height: `${1 + Math.random() * 2}px`, borderRadius: '50%', background: '#fff'
            }}
          />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '2rem 1rem', gap: '1rem', minHeight: '100%' }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3.5rem', lineHeight: 1 }}>♊</div>
          <h1 style={{ color: '#e9d5ff', fontFamily: 'Playfair Display,serif', fontSize: 'clamp(1.4rem,4vw,2rem)', margin: '0.5rem 0', textShadow: '0 0 20px rgba(192,132,252,0.5)' }}>
            Your Birthday Horoscope
          </h1>
          <p style={{ color: '#a78bca', fontSize: '0.85rem', fontStyle: 'italic', margin: 0 }}>
            Gemini ♊ · Jun 16 · 2026 · Tap each card to reveal ✨
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', maxWidth: '500px', width: '100%' }}>
          {cards.map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.15, type: 'spring', bounce: 0.4 }}
              onClick={() => toggle(i)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)',
                border: `1px solid ${c.color}44`, borderRadius: '16px', padding: '1rem 1.2rem', cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ color: c.color, fontWeight: 700, fontSize: '0.95rem' }}>{c.title}</div>
                  {!revealed.includes(i) && <div style={{ color: '#6040a0', fontSize: '0.75rem' }}>tap to reveal ✨</div>}
                </div>
                <motion.span animate={{ rotate: revealed.includes(i) ? 180 : 0 }} style={{ color: c.color, fontSize: '1rem' }}>▼</motion.span>
              </div>
              <AnimatePresence>
                {revealed.includes(i) && (
                  <motion.p initial={{ opacity: 0, height: 0, marginTop: 0 }} animate={{ opacity: 1, height: 'auto', marginTop: '0.8rem' }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }} transition={{ duration: 0.3 }}
                    style={{ color: '#c4b5fd', margin: 0, fontSize: '0.88rem', lineHeight: 1.7, borderTop: `1px solid ${c.color}33`, paddingTop: '0.7rem' }}
                  >{c.text}</motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.button onClick={onBack} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{
            background: 'rgba(192,132,252,0.15)', color: '#e9d5ff', border: '1px solid rgba(192,132,252,0.35)',
            borderRadius: '50px', padding: '0.65rem 2rem', fontSize: '0.95rem', cursor: 'pointer', backdropFilter: 'blur(10px)', marginTop: '0.5rem'
          }}
        >← Back to Gifts</motion.button>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════
   SCRATCH CARD
═══════════════════════════════════════ */
export function ScratchCardPhase({ onBack }) {
  const canvasRef = useRef(null);
  const [scratchedPercent, setScratchedPercent] = useState(0);
  const revealed = scratchedPercent > 55;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Gold shimmer scratch layer
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#f0d060');
    grad.addColorStop(0.3, '#ffeaa0');
    grad.addColorStop(0.6, '#d4a820');
    grad.addColorStop(1, '#f0d060');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Sparkle dots
    for (let i = 0; i < 300; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(180,120,0,0.2)';
      const size = 1 + Math.random() * 3;
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Center label
    ctx.fillStyle = 'rgba(120,80,0,0.7)';
    ctx.font = 'bold 18px "Comic Sans MS", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Scratch Here ✨', w / 2, h / 2);

    let isDrawing = false;
    let lastX = 0, lastY = 0;

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height),
      };
    };

    const startDraw = (e) => {
      isDrawing = true;
      const { x, y } = getPos(e);
      lastX = x; lastY = y;
    };
    const stopDraw = () => { isDrawing = false; checkScratched(); };
    const draw = (e) => {
      if (!isDrawing) return;
      e.preventDefault();
      const { x, y } = getPos(e);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.lineWidth = 52;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      lastX = x; lastY = y;
    };

    const checkScratched = () => {
      const imageData = ctx.getImageData(0, 0, w, h);
      const pixels = imageData.data;
      let clear = 0;
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) clear++;
      }
      setScratchedPercent((clear / (pixels.length / 4)) * 100);
    };

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDraw);
    canvas.addEventListener('mouseleave', stopDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDraw);

    return () => {
      canvas.removeEventListener('mousedown', startDraw);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDraw);
      canvas.removeEventListener('mouseleave', stopDraw);
      canvas.removeEventListener('touchstart', startDraw);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDraw);
    };
  }, []);

  // Fire confetti when fully revealed
  useEffect(() => {
    if (revealed) {
      import('canvas-confetti').then(({ default: confetti }) => {
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.5 }, colors: ['#ffd700', '#ff69b4', '#c9b1ff', '#fff'] });
      });
    }
  }, [revealed]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{
        position: 'fixed', inset: 0,
        background: 'linear-gradient(135deg, #1a0a2e, #2d0d4e, #1a0030)',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', zIndex: 20, padding: '1rem', gap: '1.2rem',
        overflow: 'hidden',
      }}
    >
      {/* Stars bg */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div key={i}
            animate={{ opacity: [0.1, 0.9, 0.1] }}
            transition={{ duration: 1.5 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 4 }}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2}px`, height: `${1 + Math.random() * 2}px`,
              borderRadius: '50%', background: '#fff',
            }}
          />
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ textAlign: 'center', zIndex: 1 }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.3rem' }}>💌</div>
        <h2 style={{
          fontFamily: "'Comic Sans MS', cursive",
          color: '#ffd700', margin: 0,
          fontSize: 'clamp(1.2rem,4vw,1.6rem)',
          textShadow: '0 0 20px rgba(255,215,0,0.5)',
        }}>
          A Secret Note
        </h2>
        <p style={{ color: '#c9b1ff', fontSize: '0.8rem', margin: '0.3rem 0 0', fontStyle: 'italic' }}>
          {revealed ? 'You found it! 🎉' : 'Scratch the gold card to reveal…'}
        </p>
      </motion.div>

      {/* Card */}
      <div style={{
        position: 'relative', width: '300px', height: '220px',
        borderRadius: '20px', overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(255,215,0,0.3), 0 0 0 2px rgba(255,215,0,0.4)',
        zIndex: 1,
      }}>
        {/* Hidden content below */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, #fff0f8, #ffe4f0)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', gap: '0.6rem', padding: '1.5rem',
        }}>
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ fontSize: '2rem' }}
          >👑</motion.div>
          <p style={{
            fontFamily: 'Playfair Display, serif',
            fontSize: '0.82rem', color: '#c2185b',
            margin: 0, fontStyle: 'italic', lineHeight: 1.6,
            textAlign: 'center',
          }}>
            "Mere b'day pe mujhe<br />
            jindagi ke saare sukh mile,<br />
            duniya mere kadam chuye,<br />
            meri jai ho 🙏<br />
            me hamesha khush rahun,<br />
            mere charno me sabka<br />
            koti koti pranam 🌸"
          </p>
          <p style={{
            fontFamily: "'Comic Sans MS', cursive",
            fontSize: '0.75rem', color: '#e91e8c', margin: 0,
          }}>
            — Birthday Maharani 👑✨
          </p>
        </div>

        {/* Scratch canvas on top */}
        <motion.canvas
          ref={canvasRef}
          width={300} height={220}
          animate={{ opacity: revealed ? 0 : 1 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'absolute', inset: 0,
            cursor: 'crosshair',
            pointerEvents: revealed ? 'none' : 'auto',
          }}
        />
      </div>

      {/* Progress bar */}
      {!revealed && (
        <div style={{ width: '300px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', zIndex: 1 }}>
          <motion.div
            animate={{ width: `${Math.min(scratchedPercent * 1.8, 100)}%` }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #ffd700, #ff69b4)', borderRadius: '4px' }}
          />
        </div>
      )}

      {revealed && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', bounce: 0.6 }}
          style={{
            background: 'rgba(255,215,0,0.15)', border: '1px solid rgba(255,215,0,0.4)',
            borderRadius: '50px', padding: '0.5rem 1.5rem',
            color: '#ffd700', fontWeight: 800, fontSize: '0.9rem', zIndex: 1,
            fontFamily: "'Comic Sans MS', cursive",
          }}
        >
          🎉 Secret unlocked!
        </motion.div>
      )}

      <motion.button onClick={onBack} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        style={{
          background: 'rgba(255,255,255,0.1)', color: '#e0b0ff',
          border: '1px solid rgba(200,100,255,0.3)', borderRadius: '50px',
          padding: '0.6rem 1.8rem', fontSize: '0.9rem', cursor: 'pointer',
          fontWeight: 700, zIndex: 1,
        }}
      >← Back to Gifts</motion.button>
    </motion.div>
  );
}


