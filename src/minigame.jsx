import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

/* ═══════════════════════════════════════
   MINI GAME — Heart Catcher 🎮
═══════════════════════════════════════ */
export function MiniGamePhase({ onBack }) {
  const canvasRef = useRef(null);
  const stateRef  = useRef({ score:0, lives:3, items:[], frame:0, running:false, basketX:0 });
  const rafRef    = useRef(null);
  const [score, setScore]       = useState(0);
  const [lives, setLives]       = useState(5);
  const [gameState, setGameState] = useState('idle'); // idle | playing | won | lost

  const BASKET_W  = 160;
  const BASKET_H  = 28;
  const GOAL      = 12;
  const SYMBOLS   = ['❤️','💖','🌸','✨','💫','🎀','💝','💗','💓','💞','🩷','🌟'];

  // ── DRAW ────────────────────────────────
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const s = stateRef.current;

    // Background
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1a0530'); grad.addColorStop(1, '#3d1060');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // Basket
    const bx = s.basketX - BASKET_W/2;
    const by = H - 60;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(bx, by, BASKET_W, BASKET_H, 12);
    const bGrad = ctx.createLinearGradient(bx, by, bx, by+BASKET_H);
    bGrad.addColorStop(0, '#ff6bb0'); bGrad.addColorStop(1, '#c2185b');
    ctx.fillStyle = bGrad; ctx.fill();
    ctx.strokeStyle = '#fff8'; ctx.lineWidth = 2; ctx.stroke();
    ctx.restore();

    // Items
    ctx.font = '24px serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    s.items.forEach(it => ctx.fillText(it.sym, it.x, it.y));

    // Score & Lives HUD
    ctx.font = 'bold 16px Arial'; ctx.fillStyle = '#ffe0f0';
    ctx.textAlign = 'left'; ctx.fillText(`❤ ${s.lives}`, 14, 26);
    ctx.textAlign = 'right'; ctx.fillText(`⭐ ${s.score}/${GOAL}`, W-14, 26);
  }, []);

  // ── GAME LOOP ────────────────────────────
  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const s = stateRef.current;
    if (!s.running) return;

    const W = canvas.width, H = canvas.height;
    s.frame++;

    // Spawn only when screen is empty (one at a time!)
    if (s.items.length === 0) {
      s.items.push({
        x: 60 + Math.random() * (W - 120),
        y: -20,
        speed: 3.5 + Math.random() * 2,
        sym: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      });
    }

    const bx = s.basketX;
    const by = H - 60;

    s.items = s.items.filter(it => {
      it.y += it.speed;
      // Catch check
      if (it.y >= by && it.y <= by + BASKET_H + 20 && Math.abs(it.x - bx) < BASKET_W/2 + 20) {
        s.score++;
        setScore(s.score);
        if (s.score >= GOAL) { s.running = false; setGameState('won'); confettiBurst(); return false; }
        return false;
      }
      // Missed
      if (it.y > H + 10) {
        s.lives--;
        setLives(s.lives);
        if (s.lives <= 0) { s.running = false; setGameState('lost'); }
        return false;
      }
      return true;
    });

    draw();
    rafRef.current = requestAnimationFrame(loop);
  }, [draw]);

  const confettiBurst = () => {
    const c = ['#ff69b4','#ffd700','#c9b1ff','#ff8fab'];
    confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 }, colors: c });
  };

  // ── MOUSE / TOUCH ────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onMove = e => {
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX ?? e.touches?.[0]?.clientX;
      if (cx != null) stateRef.current.basketX = cx - rect.left;
    };
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('touchmove', onMove, { passive: true });
    return () => { canvas.removeEventListener('mousemove', onMove); canvas.removeEventListener('touchmove', onMove); };
  }, []);

  // ── RESIZE ──────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      stateRef.current.basketX = canvas.width / 2;
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const startGame = () => {
    const s = stateRef.current;
    s.score = 0; s.lives = 5; s.items = []; s.frame = 0; s.running = true;
    setScore(0); setLives(5); setGameState('playing');
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(loop);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  return (
    <motion.div
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      style={{position:'fixed',inset:0,background:'#1a0530',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:20,overflow:'hidden'}}
    >
      <canvas ref={canvasRef} style={{position:'absolute',inset:0,width:'100%',height:'100%',touchAction:'none'}} />

      {/* Overlay UI */}
      <div style={{position:'relative',zIndex:1,pointerEvents:'none',width:'100%',height:'100%'}}>

        {/* IDLE screen */}
        <AnimatePresence>
          {gameState === 'idle' && (
            <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.8}}
              style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1rem',pointerEvents:'auto'}}
            >
              <div style={{textAlign:'center',background:'rgba(0,0,0,0.5)',backdropFilter:'blur(12px)',borderRadius:'24px',padding:'2rem',border:'1px solid rgba(255,100,180,0.3)'}}>
                <div style={{fontSize:'3rem',marginBottom:'0.5rem'}}>🎮</div>
                <h2 style={{color:'#ffc0e0',fontFamily:"'Comic Sans MS',cursive",fontSize:'1.5rem',margin:'0 0 0.5rem'}}>Heart Catcher!</h2>
                <p style={{color:'#e090c0',fontSize:'0.9rem',margin:'0 0 1.2rem'}}>Move your mouse (or finger) to catch hearts ❤️<br/>Catch <strong style={{color:'#ff69b4'}}>12</strong> to win! You have 5 lives 💖</p>
                <motion.button onClick={startGame} whileHover={{scale:1.07}} whileTap={{scale:0.95}}
                  style={{background:'linear-gradient(135deg,#e91e8c,#ff6b9d)',color:'#fff',border:'none',borderRadius:'50px',padding:'0.75rem 2.5rem',fontSize:'1.1rem',fontWeight:900,fontFamily:"'Comic Sans MS',cursive",cursor:'pointer',boxShadow:'0 4px 20px rgba(233,30,140,0.4)'}}>
                  Play! 🌸
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* WON screen */}
        <AnimatePresence>
          {gameState === 'won' && (
            <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}} exit={{opacity:0}}
              transition={{type:'spring',bounce:0.6}}
              style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1rem',pointerEvents:'auto'}}
            >
              <div style={{textAlign:'center',background:'rgba(0,0,0,0.6)',backdropFilter:'blur(16px)',borderRadius:'24px',padding:'2rem',border:'1px solid rgba(255,200,100,0.4)'}}>
                <motion.div animate={{rotate:[0,15,-15,0],scale:[1,1.3,1]}} transition={{repeat:Infinity,duration:1.5}} style={{fontSize:'3rem'}}>🎉</motion.div>
                <h2 style={{color:'#ffd700',fontFamily:"'Comic Sans MS',cursive",fontSize:'1.6rem',margin:'0.5rem 0'}}>You Won! 🌟</h2>
                <p style={{color:'#ffe0b0',fontSize:'1rem',margin:'0 0 0.3rem'}}>Score: <strong>{score}</strong> hearts caught!</p>
                <p style={{color:'#ffb0d0',fontSize:'0.9rem',fontStyle:'italic',margin:'0 0 1.2rem'}}>Just like Shagun catches everyone's hearts in real life 💖</p>
                <div style={{display:'flex',gap:'0.8rem',justifyContent:'center',flexWrap:'wrap'}}>
                  <motion.button onClick={startGame} whileHover={{scale:1.07}} whileTap={{scale:0.95}}
                    style={{background:'linear-gradient(135deg,#e91e8c,#ff6b9d)',color:'#fff',border:'none',borderRadius:'50px',padding:'0.6rem 1.5rem',fontSize:'0.95rem',fontWeight:900,fontFamily:"'Comic Sans MS',cursive",cursor:'pointer'}}>
                    Play Again 🔄
                  </motion.button>
                  <motion.button onClick={onBack} whileHover={{scale:1.07}} whileTap={{scale:0.95}}
                    style={{background:'rgba(255,255,255,0.15)',color:'#ffe0f0',border:'1px solid rgba(255,255,255,0.3)',borderRadius:'50px',padding:'0.6rem 1.5rem',fontSize:'0.95rem',fontWeight:700,cursor:'pointer'}}>
                    ← Gifts
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* LOST screen */}
        <AnimatePresence>
          {gameState === 'lost' && (
            <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}} exit={{opacity:0}}
              transition={{type:'spring',bounce:0.5}}
              style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1rem',pointerEvents:'auto'}}
            >
              <div style={{textAlign:'center',background:'rgba(0,0,0,0.6)',backdropFilter:'blur(16px)',borderRadius:'24px',padding:'2rem',border:'1px solid rgba(255,100,100,0.3)'}}>
                <div style={{fontSize:'3rem'}}>😅</div>
                <h2 style={{color:'#ff8080',fontFamily:"'Comic Sans MS',cursive",fontSize:'1.5rem',margin:'0.5rem 0'}}>Almost!</h2>
                <p style={{color:'#ffc0c0',fontSize:'0.9rem',margin:'0 0 1.2rem'}}>Score: {score}/{GOAL} — so close! Try again? 🌸</p>
                <div style={{display:'flex',gap:'0.8rem',justifyContent:'center',flexWrap:'wrap'}}>
                  <motion.button onClick={startGame} whileHover={{scale:1.07}} whileTap={{scale:0.95}}
                    style={{background:'linear-gradient(135deg,#e91e8c,#ff6b9d)',color:'#fff',border:'none',borderRadius:'50px',padding:'0.6rem 1.5rem',fontSize:'0.95rem',fontWeight:900,fontFamily:"'Comic Sans MS',cursive",cursor:'pointer'}}>
                    Try Again 🔄
                  </motion.button>
                  <motion.button onClick={onBack} whileHover={{scale:1.07}} whileTap={{scale:0.95}}
                    style={{background:'rgba(255,255,255,0.15)',color:'#ffe0f0',border:'1px solid rgba(255,255,255,0.3)',borderRadius:'50px',padding:'0.6rem 1.5rem',fontSize:'0.95rem',fontWeight:700,cursor:'pointer'}}>
                    ← Gifts
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back button (only when playing) */}
        {gameState === 'playing' && (
          <button onClick={() => { stateRef.current.running = false; cancelAnimationFrame(rafRef.current); onBack(); }}
            style={{position:'absolute',top:'12px',left:'12px',background:'rgba(0,0,0,0.4)',color:'#ffc0e0',border:'1px solid rgba(255,150,200,0.3)',borderRadius:'50px',padding:'0.3rem 1rem',fontSize:'0.8rem',cursor:'pointer',pointerEvents:'auto'}}>
            ← Back
          </button>
        )}
      </div>
    </motion.div>
  );
}
