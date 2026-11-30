import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import nowPhoto from './assets/puzzle_photo.jpg';

const GRID = 3; // 3x3

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Keep shuffling until solvable and not already solved
  return a;
}

function isSolvable(tiles) {
  const flat = tiles.filter(t => t !== null);
  let inv = 0;
  for (let i = 0; i < flat.length - 1; i++)
    for (let j = i + 1; j < flat.length; j++)
      if (flat[i] > flat[j]) inv++;
  return inv % 2 === 0;
}

function makePuzzle() {
  const total = GRID * GRID;
  let tiles;
  do {
    tiles = shuffle([...Array(total - 1).keys(), null]);
  } while (!isSolvable(tiles) || tiles.every((t, i) => t === (i < total - 1 ? i : null)));
  return tiles;
}

function isSolved(tiles) {
  const total = GRID * GRID;
  return tiles.every((t, i) => t === (i < total - 1 ? i : null));
}

/* ═══════════════════════════════════════
   SLIDING PHOTO PUZZLE 🧩
═══════════════════════════════════════ */
export function PuzzlePhase({ onBack, onStart }) {
  const [tiles, setTiles]     = useState(() => makePuzzle());
  const [solved, setSolved]   = useState(false);
  const [moves, setMoves]     = useState(0);
  const [started, setStarted] = useState(false);
  const puzzleAudioRef = useRef(null);

  // Play puzzle music when game starts
  useEffect(() => {
    if (!started) return;
    const audio = new Audio('/audio/puzzle.mp4');
    audio.loop = true;
    audio.volume = 0.55;
    puzzleAudioRef.current = audio;
    audio.play().catch(e => console.warn('Puzzle audio blocked:', e));
    return () => {
      audio.pause();
      audio.src = '';
    };
  }, [started]);

  const TILE_SIZE = Math.min(Math.floor((Math.min(window.innerWidth, 420) - 40) / GRID), 120);
  const BOARD_SIZE = TILE_SIZE * GRID;

  const handleTileClick = useCallback((idx) => {
    if (solved) return;
    const emptyIdx = tiles.indexOf(null);
    const row = i => Math.floor(i / GRID), col = i => i % GRID;
    const adjacent =
      (row(idx) === row(emptyIdx) && Math.abs(col(idx) - col(emptyIdx)) === 1) ||
      (col(idx) === col(emptyIdx) && Math.abs(row(idx) - row(emptyIdx)) === 1);
    if (!adjacent) return;

    const next = [...tiles];
    [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
    setTiles(next);
    setMoves(m => m + 1);
    if (isSolved(next)) {
      setSolved(true);
      setTimeout(() => confetti({ particleCount: 100, spread: 90, origin: { y: 0.6 }, colors: ['#ff69b4','#ffd700','#c9b1ff'] }), 200);
    }
  }, [tiles, solved]);

  const reset = () => { setTiles(makePuzzle()); setSolved(false); setMoves(0); setStarted(true); if(onStart) onStart(); };

  return (
    <motion.div
      initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      style={{position:'fixed',inset:0,background:'linear-gradient(135deg,#1a0a2e,#2d0d4e,#0d0420)',
        display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:20,overflow:'hidden'}}
    >
      {/* Starfield */}
      <div style={{position:'fixed',inset:0,pointerEvents:'none'}}>
        {Array.from({length:50}).map((_,i)=>(
          <motion.div key={i} animate={{opacity:[0.1,0.8,0.1]}}
            transition={{duration:1.5+Math.random()*3,repeat:Infinity,delay:Math.random()*4}}
            style={{position:'absolute',top:`${Math.random()*100}%`,left:`${Math.random()*100}%`,
              width:`${1+Math.random()*1.5}px`,height:`${1+Math.random()*1.5}px`,borderRadius:'50%',background:'#fff'}}
          />
        ))}
      </div>

      <div style={{position:'relative',zIndex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:'1rem',padding:'1rem'}}>
        <motion.div initial={{opacity:0,y:-20}} animate={{opacity:1,y:0}} style={{textAlign:'center'}}>
          <h2 style={{color:'#f0c0ff',fontFamily:"'Comic Sans MS',cursive",fontSize:'clamp(1.2rem,4vw,1.7rem)',margin:'0 0 0.2rem',
            textShadow:'0 0 16px rgba(200,100,255,0.5)'}}>🧩 Photo Puzzle</h2>
          <p style={{color:'#c090e0',fontSize:'0.8rem',margin:0,fontStyle:'italic'}}>
            Slide tiles to reveal the photo · Moves: <strong style={{color:'#f0c0ff'}}>{moves}</strong>
          </p>
        </motion.div>

        {/* IDLE — show scrambled preview + start */}
        {!started && !solved && (
          <motion.div initial={{opacity:0,scale:0.9}} animate={{opacity:1,scale:1}}
            style={{textAlign:'center',background:'rgba(255,255,255,0.08)',backdropFilter:'blur(12px)',borderRadius:'20px',padding:'1.5rem',border:'1px solid rgba(200,100,255,0.25)'}}>
            <div style={{fontSize:'3rem',marginBottom:'0.5rem'}}>🎭</div>
            <p style={{color:'#e0b0ff',margin:'0 0 1rem',fontSize:'0.9rem'}}>Solve the puzzle to reveal a surprise photo! 📸</p>
            <motion.button onClick={() => { setStarted(true); if(onStart) onStart(); }} whileHover={{scale:1.06}} whileTap={{scale:0.95}}
              style={{background:'linear-gradient(135deg,#a855f7,#ec4899)',color:'#fff',border:'none',borderRadius:'50px',
                padding:'0.7rem 2rem',fontSize:'1rem',fontWeight:900,fontFamily:"'Comic Sans MS',cursive",cursor:'pointer',
                boxShadow:'0 4px 20px rgba(168,85,247,0.4)'}}>
              Let's Go! 🌟
            </motion.button>
          </motion.div>
        )}

        {/* BOARD */}
        {started && !solved && (
          <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{type:'spring',bounce:0.4}}>
            <div style={{position:'relative',width:BOARD_SIZE,height:BOARD_SIZE,
              borderRadius:'12px',overflow:'hidden',boxShadow:'0 8px 40px rgba(168,85,247,0.4)',
              border:'2px solid rgba(200,100,255,0.4)'}}>
              {tiles.map((tile, idx) => {
                if (tile === null) return (
                  <div key="empty" style={{position:'absolute',
                    left:(idx%GRID)*TILE_SIZE, top:Math.floor(idx/GRID)*TILE_SIZE,
                    width:TILE_SIZE, height:TILE_SIZE, background:'rgba(0,0,0,0.6)'}} />
                );
                const srcCol = tile % GRID, srcRow = Math.floor(tile / GRID);
                const destCol = idx % GRID, destRow = Math.floor(idx / GRID);
                return (
                  <motion.div key={tile}
                    layout transition={{type:'spring',stiffness:300,damping:30}}
                    onClick={() => handleTileClick(idx)}
                    whileHover={{brightness:1.1}}
                    style={{position:'absolute',
                      left: destCol*TILE_SIZE, top: destRow*TILE_SIZE,
                      width:TILE_SIZE, height:TILE_SIZE,
                      cursor:'pointer', overflow:'hidden',
                      border:'1px solid rgba(255,255,255,0.15)',
                      boxSizing:'border-box',
                    }}
                  >
                    <img src={nowPhoto} alt="" draggable={false}
                      style={{
                        position:'absolute',
                        width:BOARD_SIZE, height:BOARD_SIZE,
                        left:-srcCol*TILE_SIZE, top:-srcRow*TILE_SIZE,
                        objectFit:'cover', pointerEvents:'none', userSelect:'none',
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>
            <div style={{textAlign:'center',marginTop:'0.8rem'}}>
              <button onClick={reset}
                style={{background:'rgba(200,100,255,0.15)',color:'#e0b0ff',border:'1px solid rgba(200,100,255,0.3)',
                  borderRadius:'50px',padding:'0.4rem 1.2rem',fontSize:'0.8rem',cursor:'pointer'}}>
                🔀 Shuffle Again
              </button>
            </div>
          </motion.div>
        )}

        {/* SOLVED */}
        <AnimatePresence>
          {solved && (
            <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}} exit={{opacity:0}}
              transition={{type:'spring',bounce:0.6}}
              style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1rem'}}
            >
              <motion.div animate={{rotate:[0,10,-10,0]}} transition={{repeat:Infinity,duration:1.5}} style={{fontSize:'2.5rem'}}>🎉</motion.div>
              <div style={{background:'rgba(255,255,255,0.1)',backdropFilter:'blur(12px)',borderRadius:'20px',
                padding:'1.2rem 1.5rem',border:'1px solid rgba(200,100,255,0.4)',textAlign:'center'}}>
                <h3 style={{color:'#ffd700',fontFamily:"'Comic Sans MS',cursive",margin:'0 0 0.4rem',fontSize:'1.3rem'}}>Puzzle Solved! 🌟</h3>
                <p style={{color:'#e0c0ff',margin:'0 0 0.8rem',fontSize:'0.85rem'}}>In just <strong style={{color:'#f0d0ff'}}>{moves} moves</strong>! You're brilliant 💫</p>
                <img src={nowPhoto} alt="Birthday Star" style={{width:BOARD_SIZE,height:BOARD_SIZE,objectFit:'cover',borderRadius:'12px',
                  border:'3px solid #a855f7',boxShadow:'0 0 30px rgba(168,85,247,0.5)'}} />
                <p style={{color:'#e0b0ff',margin:'0.6rem 0 0',fontSize:'0.8rem',fontStyle:'italic'}}>
                  ✨ Happy Birthday, Sweetheart! 💕 ✨
                </p>
              </div>
              <div style={{display:'flex',gap:'0.8rem',flexWrap:'wrap',justifyContent:'center'}}>
                <motion.button onClick={reset} whileHover={{scale:1.06}} whileTap={{scale:0.95}}
                  style={{background:'linear-gradient(135deg,#a855f7,#ec4899)',color:'#fff',border:'none',borderRadius:'50px',
                    padding:'0.6rem 1.5rem',fontSize:'0.9rem',fontWeight:900,fontFamily:"'Comic Sans MS',cursive",cursor:'pointer'}}>
                  Play Again 🔄
                </motion.button>
                <motion.button onClick={onBack} whileHover={{scale:1.06}} whileTap={{scale:0.95}}
                  style={{background:'rgba(255,255,255,0.12)',color:'#e0b0ff',border:'1px solid rgba(200,100,255,0.3)',
                    borderRadius:'50px',padding:'0.6rem 1.5rem',fontSize:'0.9rem',fontWeight:700,cursor:'pointer'}}>
                  ← Gifts
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back button when playing */}
        {started && !solved && (
          <motion.button onClick={onBack} whileHover={{scale:1.05}} whileTap={{scale:0.95}}
            style={{background:'rgba(200,100,255,0.12)',color:'#e0b0ff',border:'1px solid rgba(200,100,255,0.25)',
              borderRadius:'50px',padding:'0.5rem 1.5rem',fontSize:'0.85rem',cursor:'pointer'}}>
            ← Back to Gifts
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
