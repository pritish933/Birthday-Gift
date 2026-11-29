import React, { useState, useEffect, useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Bubu, Dudu } from './characters';
import bunnyDp from './assets/shagun_dp.png';
import childhoodPhoto from './assets/shagun_childhood.png';
import nowPhoto from './assets/shagun_now.png';
import heartBg from './assets/heart_bg.png';
import { GiftsPhase, StarMapPhase, NewspaperPhase, HoroscopePhase, ScratchCardPhase } from './gifts';
import { MiniGamePhase } from './minigame';
import { PuzzlePhase } from './puzzle';


/* ── PRELOADER ── */
const GIF_PATHS=['/gifs/bubu_dudu_main.gif','/gifs/bubu_angry.gif','/gifs/sticker1.gif','/gifs/sticker2.gif','/gifs/sticker3.gif','/gifs/sticker4.gif','/gifs/sticker5.gif','/gifs/bubu_happy.gif','/gifs/happy_birthday.gif','/gifs/bubu_love.gif','/gifs/bubu_cake.gif'];
function Preloader({onDone}){
  const [p,setP]=useState(0);
  useEffect(()=>{
    let loaded=0; const total=GIF_PATHS.length;
    Promise.all(GIF_PATHS.map(src=>new Promise(res=>{const i=new Image();i.onload=i.onerror=()=>{loaded++;setP(Math.round(loaded/total*100));res();};i.src=src;}))).then(()=>setTimeout(onDone,400));
  },[onDone]);
  return(
    <motion.div key="pre" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
      style={{position:'fixed',inset:0,background:'linear-gradient(135deg,#fff0f8,#fce4ec)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1.5rem',zIndex:100}}>
      <motion.div animate={{rotate:[0,10,-10,0],scale:[1,1.15,1]}} transition={{repeat:Infinity,duration:1.4}} style={{fontSize:'4rem'}}>🎁</motion.div>
      <div style={{textAlign:'center'}}>
        <h2 style={{fontFamily:"'Comic Sans MS',cursive",color:'#c2185b',fontSize:'clamp(1rem,3vw,1.4rem)',margin:'0 0 0.3rem'}}>Getting everything ready...</h2>
        <p style={{color:'#e91e8c',fontSize:'0.85rem',fontStyle:'italic',margin:0}}>Something special is loading for Birthday Star 🌸</p>
      </div>
      <div style={{width:'min(220px,70vw)',height:'10px',background:'rgba(233,30,140,0.12)',borderRadius:'5px',overflow:'hidden'}}>
        <motion.div animate={{width:`${p}%`}} transition={{duration:0.3}} style={{height:'100%',background:'linear-gradient(90deg,#e91e8c,#ff6b9d)',borderRadius:'5px'}}/>
      </div>
      <p style={{color:'#c2185b',fontSize:'0.85rem',fontWeight:700}}>{p}%</p>
    </motion.div>
  );
}

/* ── BIRTHDAY COUNTDOWN ── */
function getBdayInfo(){
  const now=new Date(),y=now.getFullYear();
  const isToday=now.getMonth()===5&&now.getDate()===16;
  const passed=now.getMonth()>5||(now.getMonth()===5&&now.getDate()>=16);
  const age=passed?y-2006:y-2007;
  if(isToday)return{isToday:true,age};
  const next=passed?new Date(y+1,5,16):new Date(y,5,16);
  const diff = next - now;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return{isToday:false, age, d, h, m, s};
}
function BirthdayCountdown(){
  const [info, setInfo] = useState(getBdayInfo());
  
  useEffect(() => {
    if (info.isToday) return;
    const timer = setInterval(() => setInfo(getBdayInfo()), 1000);
    return () => clearInterval(timer);
  }, [info.isToday]);

  return(
    <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:0.3}}
      style={{background:'rgba(255,255,255,0.82)',backdropFilter:'blur(12px)',border:'2px solid #FFB7C5',borderRadius:'16px',padding:'0.6rem 1.1rem',textAlign:'center',boxShadow:'0 4px 16px rgba(233,30,140,0.15)',maxWidth:'320px',width:'100%'}}>
      {info.isToday
        ?<p style={{color:'#c2185b',fontWeight:800,margin:0,fontSize:'0.95rem'}}>🎂 Today is your birthday! You're {info.age}! 🌸</p>
        :<>
          <p style={{color:'#e91e8c',margin:0,fontSize:'0.75rem',fontStyle:'italic'}}>Jun 16 · Gemini ♊ · {info.age} years of being awesome</p>
          <div style={{color:'#c2185b',fontWeight:900,margin:'0.4rem 0 0',fontSize:'1.1rem', display:'flex', justifyContent:'center', gap:'8px', fontFamily:"'Comic Sans MS', cursive"}}>
             <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}><span style={{background:'#ffb7c5', padding:'2px 6px', borderRadius:'6px', color:'#fff'}}>{info.d}</span><span style={{fontSize:'0.6rem', marginTop:'2px'}}>DAYS</span></div>
             <span>:</span>
             <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}><span style={{background:'#ffb7c5', padding:'2px 6px', borderRadius:'6px', color:'#fff'}}>{info.h.toString().padStart(2, '0')}</span><span style={{fontSize:'0.6rem', marginTop:'2px'}}>HRS</span></div>
             <span>:</span>
             <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}><span style={{background:'#ffb7c5', padding:'2px 6px', borderRadius:'6px', color:'#fff'}}>{info.m.toString().padStart(2, '0')}</span><span style={{fontSize:'0.6rem', marginTop:'2px'}}>MIN</span></div>
             <span>:</span>
             <div style={{display:'flex', flexDirection:'column', alignItems:'center'}}><span style={{background:'#ffb7c5', padding:'2px 6px', borderRadius:'6px', color:'#fff'}}>{info.s.toString().padStart(2, '0')}</span><span style={{fontSize:'0.6rem', marginTop:'2px'}}>SEC</span></div>
          </div>
        </>}
    </motion.div>
  );
}

/* ── PROGRESS DOTS ── */
const PHASE_STEP={envelope:0,question:1,welcome:2,memory:3,celebration:4,lets_cut_cake:4,cake:5,revealed:6,gifts:6,starmap:6,newspaper:6,minigame:6,horoscope:6,puzzle:6};
const STEP_LABELS=['💌','💕','👋','📸','🎉','🎂','🎁'];
function ProgressDots({phase}){
  const cur=PHASE_STEP[phase]??0;
  return(
    <div style={{position:'fixed',bottom:'14px',left:'50%',transform:'translateX(-50%)',display:'flex',gap:'6px',alignItems:'center',zIndex:50,background:'rgba(255,255,255,0.75)',backdropFilter:'blur(10px)',borderRadius:'20px',padding:'5px 10px',boxShadow:'0 2px 12px rgba(233,30,140,0.15)',border:'1px solid rgba(255,183,197,0.5)'}}>
      {STEP_LABELS.map((lbl,i)=>(
        <motion.div key={i} animate={{scale:i===cur?1.4:1,opacity:i<=cur?1:0.3}} transition={{type:'spring',bounce:0.5}}
          style={{fontSize:i===cur?'1rem':'0.65rem',lineHeight:1}}>{i<=cur?lbl:'·'}</motion.div>
      ))}
    </div>
  );
}

/* ── PHOTO VIEWER MODAL ── */
function PhotoViewer({src,alt,onClose}){
  return(
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}
      style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.88)',backdropFilter:'blur(10px)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:200,padding:'1rem'}}>
      <motion.div initial={{scale:0.7}} animate={{scale:1}} exit={{scale:0.7}} transition={{type:'spring',bounce:0.4}}
        onClick={e=>e.stopPropagation()} style={{position:'relative',maxWidth:'min(90vw,420px)',width:'100%'}}>
        <img src={src} alt={alt} style={{width:'100%',borderRadius:'16px',boxShadow:'0 8px 48px rgba(0,0,0,0.6)',display:'block'}}/>
        <button onClick={onClose} style={{position:'absolute',top:'-12px',right:'-12px',background:'#e91e8c',color:'#fff',border:'none',borderRadius:'50%',width:'32px',height:'32px',fontSize:'1rem',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 2px 8px rgba(0,0,0,0.3)'}}>✕</button>
        <p style={{color:'rgba(255,255,255,0.6)',textAlign:'center',fontSize:'0.75rem',marginTop:'0.5rem',fontStyle:'italic'}}>tap outside to close</p>
      </motion.div>
    </motion.div>
  );
}


/* ── STARFIELD ── */
function Starfield() {
  const ref = useRef(null); const raf = useRef();
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d');
    const resize = () => { c.width = innerWidth; c.height = innerHeight; };
    resize(); addEventListener('resize', resize);
    const stars = Array.from({length:80},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.8+.3,ph:Math.random()*Math.PI*2,sp:.004+Math.random()*.006}));
    let t=0; const loop=()=>{ ctx.clearRect(0,0,c.width,c.height); t++; stars.forEach(s=>{ const a=.25+.55*Math.sin(t*s.sp+s.ph); ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(255,190,220,${a})`;ctx.fill(); }); raf.current=requestAnimationFrame(loop); }; loop();
    return () => { removeEventListener('resize',resize); cancelAnimationFrame(raf.current); };
  }, []);
  return <canvas ref={ref} style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:0}}/>;
}

/* ── TYPEWRITER ── */
function useTypewriter(text, speed=28, active=false) {
  const [out,setOut] = useState('');
  useEffect(() => { if(!active)return; setOut(''); let i=0; const id=setInterval(()=>{setOut(text.slice(0,i+1));i++;if(i>=text.length)clearInterval(id);},speed); return()=>clearInterval(id); },[text,speed,active]);
  return out;
}

/* ── ENTRY PHASE ── */
function EntryPhase({ onEnter }) {
  const [val, setVal] = useState('');
  const [err, setErr] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if(val.trim().toLowerCase() === 'shagun') {
      onEnter();
    } else {
      setErr(true);
      setTimeout(() => setErr(false), 800);
    }
  };
  return (
    <motion.div key="entry" initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} exit={{opacity:0, y:-40}}
      style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1.5rem',padding:'2rem',background:'rgba(255,255,255,0.7)',backdropFilter:'blur(12px)',borderRadius:'24px',border:'2px solid rgba(255,183,197,0.8)',boxShadow:'0 8px 32px rgba(233,30,140,0.15)',maxWidth:'360px',width:'90vw',textAlign:'center'}}>
      <motion.div animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:2}} style={{fontSize:'3.5rem'}}>🎀</motion.div>
      <div>
        <h2 style={{fontFamily:"'Comic Sans MS',cursive",color:'#c2185b',margin:'0 0 0.5rem',fontSize:'1.6rem'}}>For Shagun Only</h2>
        <p style={{color:'#e91e8c',margin:0,fontSize:'0.9rem',fontStyle:'italic'}}>Type your name to enter</p>
      </div>
      <form onSubmit={handleSubmit} style={{width:'100%',display:'flex',flexDirection:'column',gap:'1rem'}}>
        <motion.input 
          animate={err ? {x:[-10,10,-10,10,0]} : {}} transition={{duration:0.4}}
          type="text" value={val} onChange={e=>setVal(e.target.value)} placeholder="Your beautiful name..." 
          style={{padding:'0.8rem 1rem',borderRadius:'12px',border:`2px solid ${err?'#ff4d4d':'#FFB7C5'}`,fontSize:'1rem',fontFamily:'inherit',textAlign:'center',background:'rgba(255,255,255,0.9)',outline:'none',boxShadow:'inset 0 2px 4px rgba(0,0,0,0.05)',color:'#333'}}
        />
        <p style={{color:'rgba(233,30,140,0.7)',fontSize:'0.75rem',margin:'-0.5rem 0 0',fontStyle:'italic'}}>Hint: The prettiest girl in the world 🌸</p>
        <button type="submit" className="btn-primary" style={{width:'100%',padding:'0.8rem',fontSize:'1rem'}}>Open ✨</button>
      </form>
    </motion.div>
  );
}

/* ── QUESTION PHASE (Bubu Dudu YES/NO) ── */
function QuestionPhase({ onYes }) {
  const [showGif, setShowGif] = useState(false);
  const [noClicks, setNoClicks] = useState(0);

  const handleNo = () => {
    setNoClicks(n => n + 1);
    setShowGif(true);
  };
  const handleYes = () => { setShowGif(false); setTimeout(onYes, 400); };

  return (
    <motion.div key="q" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0,y:-60}}
      style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1.8rem',zIndex:1,textAlign:'center',padding:'1.5rem'}}>

      {/* Question Text */}
      <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'0.3rem'}}>
        <p style={{
          fontFamily:"'Comic Sans MS', 'Chalkboard SE', cursive",
          fontSize:'2.1rem',
          fontWeight:'bold',
          color:'#1a1a1a',
          margin:0,
          lineHeight:1.3,
          textShadow:'0 1px 3px rgba(255,255,255,0.8)'
        }}>I made something special for u</p>
        <p style={{
          fontFamily:"'Comic Sans MS', 'Chalkboard SE', cursive",
          fontSize:'2.1rem',
          fontWeight:'bold',
          color:'#1a1a1a',
          margin:0,
          lineHeight:1.3,
          textShadow:'0 1px 3px rgba(255,255,255,0.8)'
        }}>do u wanna see it?</p>
      </div>

      {/* GIF sticker — MIRRORED + animated */}
      <motion.div
        animate={{y:[0,-8,0]}}
        transition={{repeat:Infinity,duration:2,ease:'easeInOut'}}
        style={{ position:'relative', display:'inline-block' }}
      >
        <img
          src="/gifs/bubu_dudu_main.gif"
          alt="Bubu and Dudu"
          style={{
            width:'320px',
            transform:'scaleX(-1)',
            display:'block',
            mixBlendMode:'multiply',
          }}
        />
        {/* floating heart above */}
        <motion.span
          animate={{y:[0,-14,0], scale:[1,1.3,1], opacity:[0.8,1,0.8]}}
          transition={{repeat:Infinity,duration:1.4,ease:'easeInOut'}}
          style={{
            position:'absolute',
            top:'-28px',
            left:'50%',
            transform:'translateX(-50%)',
            fontSize:'2rem',
            filter:'drop-shadow(0 2px 6px rgba(233,30,140,0.5))'
          }}
        >❤️</motion.span>
      </motion.div>


      {/* YES / NO Buttons */}
      <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'2rem',marginTop:'0.5rem'}}>
        <motion.button
          onClick={handleYes}
          whileHover={{scale:1.1}}
          whileTap={{scale:.93}}
          style={{
            background:'#e02020',
            color:'#fff',
            border:'none',
            borderRadius:'50px',
            padding:'0.85rem 3rem',
            fontSize:'1.5rem',
            fontWeight:'900',
            fontFamily:"'Comic Sans MS', 'Chalkboard SE', cursive",
            letterSpacing:'0.08em',
            boxShadow:'0 4px 18px rgba(224,32,32,0.35)',
            cursor:'pointer',
            textTransform:'uppercase'
          }}
        >
          YES
        </motion.button>
        <motion.button
          onClick={handleNo}
          whileHover={{scale:1.08}}
          whileTap={{scale:.93}}
          style={{
            background:'#e02020',
            color:'#fff',
            border:'none',
            borderRadius:'50px',
            padding:'0.85rem 2.8rem',
            fontSize:'1.5rem',
            fontWeight:'900',
            fontFamily:"'Comic Sans MS', 'Chalkboard SE', cursive",
            letterSpacing:'0.08em',
            boxShadow:'0 4px 18px rgba(224,32,32,0.35)',
            cursor:'pointer',
            textTransform:'uppercase'
          }}
        >
          {noClicks > 0 ? `NO ${'🥺'.repeat(Math.min(noClicks,3))}` : 'NO'}
        </motion.button>
      </div>

      {/* GIF Popup when NO is clicked */}
      <AnimatePresence>
        {showGif && (
          <motion.div
            initial={{opacity:0,scale:.5}}
            animate={{opacity:1,scale:1}}
            exit={{opacity:0,scale:.5}}
            transition={{type:'spring',bounce:.5}}
            style={{position:'fixed',inset:0,zIndex:9000,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'1rem',background:'rgba(255,200,220,0.55)',backdropFilter:'blur(6px)'}}
          >
            <motion.div animate={{rotate:[-3,3,-3]}} transition={{repeat:Infinity,duration:.4}}
              style={{background:'rgba(255,255,255,.92)',borderRadius:'24px',padding:'1.5rem',boxShadow:'0 8px 40px rgba(233,30,140,.3)',display:'flex',flexDirection:'column',alignItems:'center',gap:'1rem'}}>
              <p style={{fontFamily:'Playfair Display,serif',fontSize:'1.2rem',color:'#c2185b',fontStyle:'italic'}}>that's not the right answer 😤</p>
              <img
                src="/gifs/bubu_angry.gif"
                alt="Dudu hitting Bubu"
                style={{width:'200px',borderRadius:'16px',boxShadow:'0 4px 20px rgba(233,30,140,.2)'}}
              />
              <motion.button onClick={handleYes}
                animate={{scale:[1,1.05,1]}} transition={{repeat:Infinity,duration:1.2}}
                style={{background:'#e02020',color:'#fff',border:'none',borderRadius:'50px',padding:'0.6rem 2rem',fontSize:'1rem',fontWeight:'900',fontFamily:"'Comic Sans MS',cursive",cursor:'pointer',boxShadow:'0 4px 18px rgba(224,32,32,0.35)'}}>
                okay okay YES 🥺
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── POLAROID CARD ── */
function PolaroidCard({photo,alt,tag,tagClass,caption,backMsg,rotate,delay,onViewFull}) {
  const [fl,setFl]=useState(false);
  return (
    <motion.div className="flip-wrap" initial={{opacity:0,y:50}} animate={{opacity:1,y:0,rotate}} transition={{delay,type:'spring'}} onClick={()=>setFl(f=>!f)}>
      <motion.div className="flip-inner" animate={{rotateY:fl?180:0}} transition={{duration:.55,type:'spring',stiffness:80}}>
        <div className="flip-front polaroid-card">
          <div className="pol-img-wrap"><img src={photo} alt={alt} className="pol-img"/><div className="pol-shine"/></div>
          <span className={`label-tag ${tagClass}`}>{tag}</span>
          <p className="pol-caption">{caption}</p>
          <div style={{display:'flex',gap:'0.5rem',alignItems:'center',justifyContent:'center'}}>
            <p className="flip-hint" style={{margin:0}}>tap to flip 🔄</p>
            {onViewFull&&<button onClick={e=>{e.stopPropagation();onViewFull();}}
              style={{background:'rgba(194,24,91,0.1)',border:'1px solid #FFB7C5',borderRadius:'20px',fontSize:'0.7rem',cursor:'pointer',color:'#c2185b',padding:'2px 8px',lineHeight:1.5}}>🔍 view</button>}
          </div>
        </div>
        <div className="flip-back">
          <p className="back-msg">{backMsg}</p>
          <span style={{fontSize:'2rem'}}>🌸</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── CAKE COMPONENTS ── */
const CandleVisual = ({ blown }) => (
  <div style={{position:'absolute',top:'8px',left:'110px',width:'20px',height:'48px',background:'linear-gradient(#ffd54f,#ffca28)',borderRadius:'5px', zIndex: 10}}>
    <AnimatePresence>{!blown&&<motion.div key="fl" exit={{opacity:0,scale:0}} style={{position:'absolute',top:'-16px',left:'3px',width:'14px',height:'16px',background:'radial-gradient(#ffff99,#ff9800)',borderRadius:'50% 50% 50% 50%/60% 60% 40% 40%'}} animate={{scale:[1,1.2,1],rotate:[-4,4,-4]}} transition={{repeat:Infinity,duration:.22}}/>}</AnimatePresence>
    {blown&&<motion.span initial={{opacity:1,y:0}} animate={{opacity:0,y:-28}} style={{position:'absolute',top:'-22px',left:'2px',fontSize:'16px'}}>💨</motion.span>}
  </div>
);

const CakeBodyVisual = () => (
  <div style={{position:'relative',width:'240px',height:'240px'}}>
    <div style={{position:'absolute',top:'56px',left:'30px',width:'180px',height:'65px',background:'linear-gradient(135deg,#ff8a80,#ff6f61)',borderRadius:'12px 12px 0 0'}}>
      {[0,1,2,3].map(i=><div key={i} style={{position:'absolute',top:0,left:`${14+i*44}px`,width:'30px',height:`${14+i*4}px`,background:'rgba(255,255,255,.75)',borderRadius:'0 0 50% 50%'}}/>)}
    </div>
    <div style={{position:'absolute',top:'121px',left:'12px',width:'216px',height:'88px',background:'linear-gradient(135deg,#f48fb1,#ce7da5)',borderRadius:'6px'}}>
      {['#fff','#ffd700','#fff','#ffd700'].map((c,i)=><div key={i} style={{position:'absolute',top:`${18+(i%2)*28}px`,left:`${20+i*48}px`,width:'12px',height:'12px',background:c,borderRadius:'50%',boxShadow:`0 0 6px ${c}`}}/>)}
    </div>
  </div>
);

/* ── CAKE PHASE ── */
function CakePhase({ onBlow }) {
  // states: 'countdown', 'blow', 'cut', 'wish'
  const [step, setStep] = useState('countdown');
  const [count, setCount] = useState(3);
  const [blown,setBlown]=useState(false);
  const [isCutting, setIsCutting]=useState(false);
  
  const [micOk,setMicOk]=useState(false);
  const [lvl,setLvl]=useState(0);
  const [denied,setDenied]=useState(false);
  const blownR=useRef(false); const rafR=useRef(); const streamR=useRef();

  // 1. Countdown Logic
  useEffect(() => {
    if (step === 'countdown') {
      if (count > 0) {
        const timer = setTimeout(() => setCount(c => c - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setStep('blow');
      }
    }
  }, [step, count]);

  const trigger=useCallback(()=>{ 
    if(blownR.current)return; 
    blownR.current=true; 
    setBlown(true); 
    if(streamR.current)streamR.current.getTracks().forEach(t=>t.stop()); 
    cancelAnimationFrame(rafR.current); 
    setTimeout(() => {
      setStep('cut');
    }, 1200); 
  },[]);

  // 2. Mic Logic for Blow Phase
  useEffect(()=>{ 
    if (step !== 'blow') return;
    let ac; 
    (async()=>{ 
      try{ 
        const s=await navigator.mediaDevices.getUserMedia({audio:true,video:false}); 
        streamR.current=s; 
        ac=new(window.AudioContext||window.webkitAudioContext)(); 
        const src=ac.createMediaStreamSource(s),an=ac.createAnalyser(); 
        an.fftSize=256; 
        src.connect(an); 
        setMicOk(true); 
        const arr=new Uint8Array(an.frequencyBinCount); 
        const chk=()=>{ 
          if(blownR.current)return; 
          an.getByteFrequencyData(arr); 
          const v=arr.reduce((a,b)=>a+b,0)/arr.length; 
          setLvl(v); 
          if(v>28){trigger();return;} 
          rafR.current=requestAnimationFrame(chk); 
        }; 
        chk(); 
      }catch{setDenied(true);} 
    })(); 
    return()=>{ 
      cancelAnimationFrame(rafR.current); 
      if(streamR.current)streamR.current.getTracks().forEach(t=>t.stop()); 
      if(ac)ac.close().catch(()=>{}); 
    }; 
  },[step, trigger]);

  const handleCutClick = () => {
    if (step === 'cut' && !isCutting) {
      setIsCutting(true);
      setTimeout(() => {
        setStep('wish');
      }, 500); // Wait for knife to drop
    }
  };

  return (
    <motion.div key="cake" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} exit={{opacity:0}}
      style={{
        position: 'fixed', inset: 0, overflow: 'hidden',
        background: 'linear-gradient(to bottom, #ffe4e1, #fce4ec)',
        textAlign:'center',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'1rem',zIndex:10
      }}>

      {/* ── THE ROOM: BALLOONS ── */}
      {['🎈','🎈','🎈','🎈'].map((b, i) => (
        <motion.div key={`balloon-${i}`} animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }} transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', fontSize: '3.5rem', top: `${5 + i * 8}%`, left: `${15 + i * 22}%`, zIndex: 1 }}
        >{b}</motion.div>
      ))}

      {/* ── THE ROOM: STICKERS ── */}
      <img src="/gifs/sticker1.gif" alt="sticker1" style={{position:'absolute', top:'10%', left:'5%', width:'clamp(80px, 12vw, 120px)', mixBlendMode:'multiply', zIndex:2}} />
      <img src="/gifs/sticker2.gif" alt="sticker2" style={{position:'absolute', top:'10%', right:'5%', width:'clamp(80px, 12vw, 120px)', mixBlendMode:'multiply', zIndex:2}} />
      <img src="/gifs/sticker5.gif" alt="sticker5" style={{position:'absolute', top:'3%', left:'50%', transform:'translateX(-50%)', width:'clamp(80px, 12vw, 120px)', mixBlendMode:'multiply', zIndex:2}} />
      <img src="/gifs/sticker3.gif" alt="sticker3" style={{position:'absolute', top:'35%', left:'3%', width:'clamp(90px, 15vw, 140px)', mixBlendMode:'multiply', zIndex:2}} />
      <img src="/gifs/sticker4.gif" alt="sticker4" style={{position:'absolute', top:'35%', right:'3%', width:'clamp(90px, 15vw, 140px)', mixBlendMode:'multiply', zIndex:2}} />
      
      {/* ── THE TABLE (Removed) ── */}

      {/* ── BOTTOM STICKERS ── */}
      <img src="/gifs/bubu_happy.gif" alt="bottom-left" style={{position:'absolute', bottom:'2%', left:'2%', width:'clamp(100px, 18vw, 160px)', mixBlendMode:'multiply', zIndex:4}} />
      <img src="/gifs/bubu_happy.gif" alt="bottom-right" style={{position:'absolute', bottom:'2%', right:'2%', width:'clamp(100px, 18vw, 160px)', transform:'scaleX(-1)', mixBlendMode:'multiply', zIndex:4}} />

      {/* ── HEADER TEXT ── */}
      <div style={{ zIndex: 10, height: '60px', marginBottom: '1rem' }}>
        {step === 'countdown' && <h2 style={{color:'#e91e8c',fontSize:'2rem',fontWeight:900}}>Wait for it... {count}</h2>}
        {step === 'blow' && <h2 style={{color:'#e91e8c',fontSize:'2rem',fontWeight:900}}>Blow the candle! 🎤</h2>}
        {step === 'cut' && <h2 style={{color:'#d81b60',fontSize:'2rem',fontWeight:900}}>Tap to cut the cake! 🔪</h2>}
        {step === 'wish' && <h2 style={{color:'#880e4f',fontSize:'2.2rem',fontWeight:900}}>Make a wish! 🌟</h2>}
      </div>

      {step === 'blow' && micOk && !blown && (
        <div className="mic-ui" style={{zIndex:10}}><div className="mic-bars">{[...Array(9)].map((_,i)=><motion.div key={i} className="mic-bar" animate={{scaleY:.15+(lvl/80)}} transition={{duration:.08}}/>)}</div></div>
      )}
      {step === 'blow' && denied && <p style={{color:'#e91e63',fontSize:'.85rem', zIndex:10}}>Mic denied — tap the cake 👆</p>}

      {/* ── CAKE INTERACTION AREA ── */}
      <motion.div 
        whileHover={step === 'blow' || step === 'cut' ? {scale:1.05} : {}} 
        whileTap={step === 'blow' || step === 'cut' ? {scale:.96} : {}} 
        onClick={() => {
          if (step === 'blow' && !blown) trigger();
          if (step === 'cut') handleCutClick();
        }}
        style={{cursor:(step==='blow'||step==='cut')?'pointer':'default', position:'relative', width:'240px', height:'240px', zIndex:10}}
      >
        {/* Knife Drop Animation */}
        <AnimatePresence>
          {(step === 'cut' || isCutting) && (
            <motion.div
              initial={{ opacity: 0, y: -80, rotate: -30 }}
              animate={isCutting ? { y: 60, opacity: 1, rotate: -15 } : { opacity: 1, y: -40, rotate: -30 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, type: 'spring' }}
              style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', fontSize: '5rem', zIndex: 12, pointerEvents: 'none' }}
            >
              🔪
            </motion.div>
          )}
        </AnimatePresence>

        {/* Left Half (Body Only) */}
        <motion.div
          animate={step === 'wish' ? { x: -35, rotate: -8, y: 10 } : { x: 0, rotate: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)', position: 'absolute', inset: 0, zIndex: 5 }}
        >
          <CakeBodyVisual />
        </motion.div>
        
        {/* Right Half (Body + Candle) */}
        <motion.div
          animate={step === 'wish' ? { x: 35, rotate: 8, y: 10 } : { x: 0, rotate: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          style={{ position: 'absolute', inset: 0, zIndex: 5 }}
        >
          <div style={{ clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)', position: 'absolute', inset: 0 }}>
            <CakeBodyVisual />
          </div>
          {/* Intact Candle attached to right half */}
          <CandleVisual blown={blown} />
        </motion.div>

        {/* Dummy hidden cake to maintain layout space */}
        <div style={{ visibility: 'hidden' }}>
          <CakeBodyVisual />
          <CandleVisual blown={blown} />
        </div>

        {/* The Plate (unsplit) */}
        <div style={{position:'absolute',top:'202px',left:'0',width:'240px',height:'28px',background:'linear-gradient(#f5f5f5,#e0e0e0)',borderRadius:'50%',boxShadow:'0 8px 20px rgba(0,0,0,.3)', zIndex: 4}}/>
      </motion.div>

      {/* ── FINAL BUTTON ── */}
      <AnimatePresence>
        {step === 'wish' && (
          <motion.button 
            className="btn-primary"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            onClick={onBlow}
            style={{ zIndex: 10, marginTop: '2rem' }}
          >
            I made a wish! 🌸
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── REVEAL ── */
const MSG = `From that little princess twirling in her red dress with a crown on her head…
to the Ghibli girl with wind in her hair, standing beautiful wherever she goes.

You've always carried magic inside you, Birthday Star.
Some things never change — and that's the most beautiful thing. 🌸

Happy Birthday. Keep shining, always. ✨`;

function RevealPhase({ onOpenGifts }) {
  const [go,setGo]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setGo(true),600);return()=>clearTimeout(t);},[]);
  const txt=useTypewriter(MSG,28,go);
  return (
    <motion.div key="rev" initial={{opacity:0,scale:.5}} animate={{opacity:1,scale:1}} transition={{type:'spring',bounce:.5}} className="panel reveal-panel">
      <div style={{display:'flex',gap:'.8rem',alignItems:'flex-end', zIndex: 1, position: 'relative'}}>
        <motion.div animate={{y:[0,-10,0],rotate:[0,6,-6,0]}} transition={{repeat:Infinity,duration:2}}><Bubu size={80}/></motion.div>
        <motion.div animate={{y:[0,-8,0],rotate:[0,-5,5,0]}} transition={{repeat:Infinity,duration:2,delay:.4}}><Dudu size={65}/></motion.div>
      </div>
      <div className="reveal-bubble-row" style={{zIndex: 1, position: 'relative'}}><span className="rev-bubble">🎉</span><span className="rev-bubble">Happy Birthday!!</span><span className="rev-bubble">🎀</span></div>
      <motion.h1 className="title-gradient" style={{fontSize:'2.4rem'}} animate={{scale:[1,1.05,1]}} transition={{repeat:Infinity,duration:2.5}}>Birthday Star 🌸</motion.h1>
      <motion.div className="reveal-photo-frame" initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.4}}>
        <img src={nowPhoto} alt="Shagun" className="reveal-photo"/>
        <div className="photo-glow"/>
      </motion.div>
      <div style={{display:'flex',gap:'.5rem'}}>{['✨','🌸','💫','🌟','🎀'].map((s,i)=><motion.span key={i} animate={{y:[0,-18,0],opacity:[.6,1,.6]}} transition={{repeat:Infinity,duration:1.4+i*.3,delay:i*.2}} style={{fontSize:'1.4rem'}}>{s}</motion.span>)}</div>
      <motion.div className="reveal-message" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.6}}>
        <p className="typewriter-text">{txt}<span className="type-cursor">|</span></p>
        <p className="sign-off"><strong>Team Wishberry 🐰</strong></p>
      </motion.div>
      <div style={{display:'flex',gap:'1rem',alignItems:'center',marginTop:'.5rem'}}>
        <img src={bunnyDp} alt="bunny" style={{width:'45px',height:'45px',borderRadius:'50%',border:'2px solid #FFB7C5',objectFit:'cover'}}/>
        <span style={{fontSize:'.9rem',color:'#c2185b',fontWeight:700}}>I am ur gift 🎁</span>
      </div>
      <motion.button
        className="btn-primary"
        onClick={onOpenGifts}
        initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.5}}
        whileHover={{scale:1.06}} whileTap={{scale:0.95}}
        style={{background:'linear-gradient(135deg,#9c27b0,#e91e8c)',boxShadow:'0 4px 22px rgba(156,39,176,0.4)',marginTop:'0.5rem'}}
      >
        Open Your Gifts! 🎁✨
      </motion.button>
    </motion.div>
  );
}

/* ── CONFETTI ── */
const fireConfetti=()=>{ const c=['#ff69b4','#ffd700','#c9b1ff','#ff8fab','#FFB7C5','#FFDA6B']; const end=Date.now()+5000; const f=()=>{ if(Date.now()>end)return; confetti({particleCount:3,angle:60,spread:55,origin:{x:0},colors:c,shapes:['star','circle'],scalar:1.3}); confetti({particleCount:3,angle:120,spread:55,origin:{x:1},colors:c,shapes:['star','circle'],scalar:1.3}); requestAnimationFrame(f); }; f(); };

/* ── ENVELOPE ── */
function EnvelopePhase({onOpen}){
  const [opened,setOpened]=useState(false);
  const click=()=>{setOpened(true);setTimeout(onOpen,1000);};
  return (
    <motion.div initial={{opacity:0,scale:.7}} animate={{opacity:1,scale:1}} exit={{opacity:0,y:-100}} transition={{type:'spring',stiffness:90}}
      style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1.5rem',zIndex:1}}>
      <p style={{color:'#c2185b',fontFamily:'Playfair Display,serif',fontSize:'1.3rem',fontStyle:'italic',textAlign:'center'}}>Something special arrived for you… 💌</p>
      <motion.div onClick={click} whileHover={{scale:1.06,y:-4}} whileTap={{scale:.96}} style={{cursor:'pointer'}}>
        <svg width="280" height="190" viewBox="0 0 280 190" fill="none">
          <rect x="2" y="35" width="276" height="153" rx="10" fill="#fff0f8" stroke="#f8bbd9" strokeWidth="2"/>
          <path d="M2 188 L140 108 L2 35Z" fill="#fce4ec" stroke="#f8bbd9" strokeWidth="1"/>
          <path d="M278 188 L140 108 L278 35Z" fill="#fce4ec" stroke="#f8bbd9" strokeWidth="1"/>
          <path d="M2 188 L140 108 L278 188Z" fill="#ffe0f0" stroke="#f8bbd9" strokeWidth="1.5"/>
          <motion.path d="M2 35 L140 118 L278 35Z" fill={opened?'#fce4ec':'#f48fb1'} stroke="#f8bbd9" strokeWidth="1.5"
            style={{transformOrigin:'140px 35px',transformBox:'fill-box'}} animate={{rotateX:opened?175:0}} transition={{duration:.7}}/>
          {!opened&&<><circle cx="140" cy="82" r="20" fill="#e91e8c"/><circle cx="140" cy="82" r="15" fill="#c2185b"/><text x="140" y="87" textAnchor="middle" fontSize="14" fill="white">🎀</text></>}
        </svg>
        {!opened&&<motion.p animate={{opacity:[.5,1,.5]}} transition={{repeat:Infinity,duration:2}} style={{textAlign:'center',color:'#c2185b',fontSize:'.85rem',fontWeight:700,marginTop:'.3rem'}}>Click to open 💕</motion.p>}
      </motion.div>
    </motion.div>
  );
}

/* ── CELEBRATION PHASE ── */
function CelebrationPhase({ onContinue }) {
  const [typed, setTyped] = useState('');
  const full = 'HAPPY BIRTHDAY';
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setTyped(full.slice(0, i + 1));
      i++;
      if (i >= full.length) clearInterval(id);
    }, 100);
    return () => clearInterval(id);
  }, []);

  /* Bunting flag colors */
  const flagColors = ['#ff6b6b','#4ecdc4','#ffe66d','#a29bfe','#fd79a8','#55efc4','#fab1a0','#74b9ff','#ffeaa7','#ff7675','#81ecec','#dfe6e9'];

  /* Confetti emoji set */
  const confettiEmojis = ['🎉','🎊','🎀','💖','✨','🌸','⭐','💫','🎈','🎁','💝','🌟'];

  return (
    <motion.div
      key="cel"
      initial={{ opacity: 0, scale: 1.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        position: 'fixed', inset: 0,
        background: '#fce4ec',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        zIndex: 10, overflow: 'hidden',
      }}
    >

      {/* ── FULL-WIDTH BUNTING FLAGS ── */}
      <svg
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '80px', zIndex: 1 }}
        viewBox="0 0 1200 80" preserveAspectRatio="none"
      >
        {/* Straight String/wire extending side to side */}
        <path d="M-50 15 L1250 15" fill="none" stroke="#d4a0aa" strokeWidth="2.5"/>
        {/* Flags hanging from wire */}
        {Array.from({length: 20}).map((_, i) => {
          const x = 30 + i * 60;
          const wireY = 15; // Straight line Y
          return (
            <motion.polygon
              key={i}
              points={`${x-15},${wireY} ${x+15},${wireY} ${x},${wireY+35}`}
              fill={flagColors[i % flagColors.length]}
              initial={{ opacity: 0, y: -20, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.1 + i * 0.04, type: 'spring', bounce: 0.6 }}
              style={{ transformOrigin: 'top' }}
            />
          );
        })}
      </svg>

      {/* ── Second bunting row (lower, staggered) ── */}
      <svg
        style={{ position: 'absolute', top: '25px', left: 0, width: '100%', height: '60px', zIndex: 1 }}
        viewBox="0 0 1200 60" preserveAspectRatio="none"
      >
        {/* Slightly lower straight string */}
        <path d="M-50 10 L1250 10" fill="none" stroke="#d4a0aa" strokeWidth="2"/>
        {Array.from({length: 19}).map((_, i) => {
          const x = 0 + i * 65;
          const wireY = 10;
          return (
            <motion.polygon
              key={i}
              points={`${x-12},${wireY} ${x+12},${wireY} ${x},${wireY+28}`}
              fill={flagColors[(i + 4) % flagColors.length]}
              initial={{ opacity: 0, y: -15, rotateX: -90 }}
              animate={{ opacity: 0.7, y: 0, rotateX: 0 }}
              transition={{ delay: 0.3 + i * 0.03, type: 'spring', bounce: 0.5 }}
              style={{ transformOrigin: 'top' }}
            />
          );
        })}
      </svg>

      {/* ── FLOATING CONFETTI PARTICLES ── */}
      {confettiEmojis.map((em, i) => (
        <motion.span
          key={`conf-${i}`}
          initial={{ opacity: 0, y: -40, x: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            y: ['-10vh', '110vh'],
            x: [0, (i % 2 === 0 ? 1 : -1) * (20 + Math.random() * 30)],
            rotate: [0, 360],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            delay: 0.5 + i * 0.3,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: `${5 + (i * 8) % 90}%`,
            fontSize: `${1 + Math.random() * 0.8}rem`,
            pointerEvents: 'none', zIndex: 2,
          }}
        >{em}</motion.span>
      ))}

      {/* ── SPARKLE DOTS ── */}
      {Array.from({length: 16}).map((_, i) => (
        <motion.div
          key={`spark-${i}`}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.2, 0.5],
          }}
          transition={{
            duration: 1.5 + Math.random(),
            delay: Math.random() * 3,
            repeat: Infinity,
          }}
          style={{
            position: 'absolute',
            top: `${10 + Math.random() * 80}%`,
            left: `${5 + Math.random() * 90}%`,
            width: `${4 + Math.random() * 6}px`,
            height: `${4 + Math.random() * 6}px`,
            borderRadius: '50%',
            background: i % 3 === 0 ? '#ffd700' : i % 3 === 1 ? '#ff69b4' : '#fff',
            boxShadow: i % 3 === 0
              ? '0 0 8px #ffd700'
              : '0 0 8px #ff69b4',
            pointerEvents: 'none', zIndex: 1,
          }}
        />
      ))}

      {/* ── FLOATING HEARTS (rising from bottom) ── */}
      {['💕','💖','💗','❤️','💘','💝'].map((h, i) => (
        <motion.span
          key={`heart-${i}`}
          animate={{
            y: ['100vh', '-10vh'],
            x: [0, (i % 2 === 0 ? 15 : -15), 0],
            opacity: [0, 0.7, 0.7, 0],
          }}
          transition={{
            duration: 6 + i * 0.8,
            delay: 1 + i * 0.9,
            repeat: Infinity,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            bottom: 0,
            left: `${10 + i * 15}%`,
            fontSize: '1.3rem',
            pointerEvents: 'none', zIndex: 1,
          }}
        >{h}</motion.span>
      ))}

      {/* ── OVAL "HAPPY BIRTHDAY" at top ── */}
      <motion.div
        initial={{ opacity: 0, y: -30, scale: 0.7 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', bounce: 0.5, delay: 0.4 }}
        style={{
          position: 'absolute', top: '12%',
          background: 'rgba(248,187,208,0.85)',
          border: '3px solid #f48fb1',
          borderRadius: '999px',
          padding: '0.7rem 3rem',
          boxShadow: '0 4px 20px rgba(233,30,140,0.25)',
          backdropFilter: 'blur(8px)',
          zIndex: 5,
        }}
      >
        <span style={{
          fontFamily: "'Comic Sans MS', 'Chalkboard SE', cursive",
          fontSize: 'clamp(1.2rem, 3.5vw, 1.8rem)',
          fontWeight: 900,
          color: '#880e4f',
          letterSpacing: '0.22em',
        }}>
          {typed}<span style={{ opacity: typed.length < full.length ? 1 : 0 }}>|</span>
        </span>
      </motion.div>

      {/* ── CENTER — Bubu Dudu birthday cake blowing GIF ── */}
      <motion.img
        src="/gifs/happy_birthday.gif"
        alt="Bubu Dudu Happy Birthday"
        initial={{ opacity: 0, scale: 0.3 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', bounce: 0.4, delay: 0.6 }}
        style={{
          width: 'clamp(260px, 45vw, 400px)',
          mixBlendMode: 'multiply',
          zIndex: 3,
        }}
      />

      {/* ── BOTTOM LEFT — Box sticker ── */}
      <motion.img
        src="/gifs/bubu_love.gif"
        alt="Bubu Dudu Gift Box"
        initial={{ opacity: 0, x: -80, rotate: -15 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ type: 'spring', bounce: 0.6, delay: 1 }}
        style={{
          position: 'absolute', bottom: '6%', left: '5%',
          width: 'clamp(110px, 18vw, 170px)',
          mixBlendMode: 'multiply',
          zIndex: 3,
        }}
      />

      {/* ── Continue button — bottom right ── */}
      <motion.button
        onClick={onContinue}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute', bottom: '7%', right: '5%',
          background: 'linear-gradient(135deg, #e91e8c, #ff6b9d)',
          color: '#fff', border: 'none', borderRadius: '50px',
          padding: '0.75rem 2rem', fontSize: '1rem', fontWeight: 900,
          fontFamily: "'Comic Sans MS', 'Chalkboard SE', cursive",
          boxShadow: '0 6px 24px rgba(233,30,140,0.4)', cursor: 'pointer',
          zIndex: 5,
        }}
      >
        make a wish! 🎂
      </motion.button>
    </motion.div>
  );
}

/* ── LETS CUT CAKE PHASE ── */
function LetsCutCakePhase({ onContinue }) {
  return (
    <div className="panel" style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '2.5rem', background: 'rgba(255, 255, 255, 0.9)',
      boxShadow: '0 10px 40px rgba(233,30,140,0.15)',
      border: '4px solid #ffb7c5', borderRadius: '30px'
    }}>
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        style={{ fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: '#d81b60', marginBottom: '1rem', textAlign: 'center' }}
      >
        Now let's cut the cake! 🍰
      </motion.h2>

      <motion.img
        src="/gifs/bubu_cake.gif"
        alt="Bubu eating cake"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, type: 'spring', bounce: 0.6 }}
        style={{ width: 'clamp(200px, 40vw, 320px)', mixBlendMode: 'multiply', marginBottom: '2rem' }}
      />

      <motion.button
        className="btn-primary"
        onClick={onContinue}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        Bring the Cake! ✨
      </motion.button>
    </div>
  );
}
/* ── AUDIO MANAGER ── */
function AudioManager({ phase, audioRef, allOpened }) {
  const currentSrcRef = useRef('');

  useEffect(() => {
    let src = '';
    let startAt = 0;
    if (phase === 'welcome') src = '/audio/welcome.m4a';
    else if (phase === 'memory' || phase === 'celebration') src = '/audio/memory.m4a';
    else if (phase === 'lets_cut_cake') src = '/audio/letscutcake.m4a';
    else if (phase === 'cake' || phase === 'revealed') src = '/audio/cake.m4a';
    else if (phase === 'starmap') src = '/audio/starmap.mp4';
    else if (phase === 'puzzle') src = '/audio/gifts.mp4';
    else if (phase === 'horoscope') {
      src = '/audio/horoscope.mp4';
      startAt = 243;
    }
    else if (phase === 'newspaper') {
      src = '/audio/newspaper.mp4';
    }
    else if (['gifts', 'minigame', 'scratchcard'].includes(phase)) {
      if (!(phase === 'gifts' && allOpened)) {
        src = '/audio/gifts.mp4';
      }
    }

    const el = audioRef.current;
    if (!el) return;

    if (!src) {
      el.pause();
      currentSrcRef.current = '';
      return;
    }

    if (currentSrcRef.current !== src) {
      currentSrcRef.current = src;
      el.pause();
      el.volume = 0.5;
      el.loop = true;
      el.src = src;

      // Wait for audio to be ready before playing (load() is async)
      const onCanPlay = () => {
        el.removeEventListener('canplay', onCanPlay);
        if (startAt > 0) el.currentTime = startAt;
        el.play().catch(e => console.warn('Audio play blocked:', e));
      };
      el.addEventListener('canplay', onCanPlay);
      el.load();

      return () => el.removeEventListener('canplay', onCanPlay);
    } else if (el.paused) {
      el.play().catch(e => console.warn('Audio play blocked:', e));
    }
  }, [phase]);

  // Handle horoscope loop explicitly
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const handleTimeUpdate = () => {
      if (phase === 'horoscope' && el.currentTime >= 265) {
        el.currentTime = 243; // loop back to 4:03
      }
    };
    el.addEventListener('timeupdate', handleTimeUpdate);
    return () => el.removeEventListener('timeupdate', handleTimeUpdate);
  }, [phase]);

  return <audio ref={audioRef} loop style={{display: 'none'}} />;
}

/* ── FLOATING MASCOT ── */
function FloatingMascot() {
  const [bubbleText, setBubbleText] = useState('');
  const [showBubble, setShowBubble] = useState(false);
  
  const compliments = [
    "You're looking pretty today! 🌸",
    "Keep smiling! ✨",
    "You are doing amazing! 💖",
    "Don't forget you're loved! 🥰",
    "Have the best day ever! 🎉",
    "You are magic! 🪄"
  ];

  const handleTap = () => {
    const randomMsg = compliments[Math.floor(Math.random() * compliments.length)];
    setBubbleText(randomMsg);
    setShowBubble(true);
    setTimeout(() => {
      setShowBubble(false);
    }, 3000);
  };

  return (
    <div style={{position:'fixed', bottom:'20px', right:'20px', zIndex:100, display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'10px'}}>
      <AnimatePresence>
        {showBubble && (
          <motion.div 
            initial={{opacity:0, y:10, scale:0.8}} 
            animate={{opacity:1, y:0, scale:1}} 
            exit={{opacity:0, y:10, scale:0.8}}
            style={{
              background:'rgba(255, 255, 255, 0.9)', backdropFilter:'blur(4px)',
              padding:'8px 14px', borderRadius:'16px 16px 0 16px', border:'2px solid #FFB7C5',
              color:'#c2185b', fontSize:'0.85rem', fontWeight:'bold', boxShadow:'0 4px 12px rgba(233,30,140,0.15)',
              maxWidth:'160px', textAlign:'center', fontFamily:"'Comic Sans MS', cursive"
            }}
          >
            {bubbleText}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div 
        whileHover={{scale:1.1}} 
        whileTap={{scale:0.9}} 
        onClick={handleTap}
        style={{cursor:'pointer', filter:'drop-shadow(0 4px 8px rgba(0,0,0,0.15))'}}
      >
        <img src="/gifs/bubu_happy.gif" alt="mascot" style={{width:'70px', transform:'scaleX(-1)'}} />
      </motion.div>
    </div>
  );
}

/* ── ALL GIFTS OPENED FINALE ── */
function AllGiftsOpenedPhase({ onRestart }) {
  useEffect(() => { fireConfetti(); }, []);
  const [showVideo, setShowVideo] = useState(false);

  const handleSmileClick = () => {
    if (navigator.vibrate) navigator.vibrate(50);
    setShowVideo(true);
  };

  const handleClose = () => setShowVideo(false);

  return (
    <motion.div
      key="all-gifts"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'spring', bounce: 0.4 }}
      style={{
        position: 'fixed', inset: 0,
        background: 'linear-gradient(135deg, #1a0a2e, #2d0d4e, #3d0060)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        zIndex: 30, gap: '1.2rem', overflow: 'hidden', padding: '2rem',
      }}
    >
      {/* Stars */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <motion.div key={i}
            animate={{ opacity: [0.1, 1, 0.1], scale: [0.8, 1.3, 0.8] }}
            transition={{ duration: 1.5 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,
              width: `${1 + Math.random() * 2.5}px`, height: `${1 + Math.random() * 2.5}px`,
              borderRadius: '50%', background: i % 4 === 0 ? '#ffd700' : '#fff',
            }}
          />
        ))}
      </div>

      {/* Floating emojis */}
      {['🎁','🌸','✨','💫','🎀','💕','🌟','🎉'].map((e, i) => (
        <motion.span key={i}
          animate={{ y: ['100vh', '-10vh'], opacity: [0, 1, 0], rotate: [0, 360] }}
          transition={{ duration: 5 + i, delay: i * 0.7, repeat: Infinity, ease: 'linear' }}
          style={{ position: 'fixed', left: `${5 + i * 12}%`, fontSize: '1.6rem', pointerEvents: 'none', zIndex: 1 }}
        >{e}</motion.span>
      ))}

      <motion.div
        animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{ fontSize: '4rem', zIndex: 2 }}
      >🎊</motion.div>

      <motion.h1
        initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }}
        style={{
          fontFamily: "'Comic Sans MS', cursive",
          fontSize: 'clamp(1.5rem, 5vw, 2.4rem)',
          color: '#ffd700',
          textShadow: '0 0 30px rgba(255,215,0,0.6), 0 0 60px rgba(255,215,0,0.3)',
          textAlign: 'center', margin: 0, zIndex: 2, lineHeight: 1.3,
        }}
      >
        You opened all the gifts! 🎁
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, type: 'spring' }}
        style={{
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,215,0,0.3)',
          borderRadius: '24px', padding: '1.5rem 2rem',
          textAlign: 'center', zIndex: 2, maxWidth: '380px',
        }}
      >
        <p style={{
          fontFamily: 'Playfair Display, serif',
          color: '#f0d0ff', fontSize: '1.05rem',
          fontStyle: 'italic', lineHeight: 1.7, margin: 0,
        }}>
          "Every gift here was made with one thought — 
          that you deserve all the happiness in the world. 
          Happy Birthday, Sweetheart! 💕"
        </p>
        <p style={{
          fontFamily: "'Comic Sans MS', cursive",
          color: '#ffd700', fontSize: '0.9rem',
          marginTop: '0.8rem', marginBottom: 0,
        }}>— Team Wishberry 💫</p>
      </motion.div>

      <motion.button
        onClick={handleSmileClick}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.8 }}
        style={{
          background: 'linear-gradient(135deg, #ffd700, #ff9d00)',
          color: '#1a0a2e', border: 'none', borderRadius: '50px',
          padding: '0.8rem 2.2rem', fontSize: '1rem', fontWeight: 900,
          fontFamily: "'Comic Sans MS', cursive", cursor: 'pointer',
          boxShadow: '0 6px 24px rgba(255,215,0,0.4)', zIndex: 2,
        }}
      >
        Keep Smiling Always 🌸
      </motion.button>

      {/* ── Local Video Modal ── */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{
              position: 'fixed', inset: 0, zIndex: 100,
              background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column', gap: '1rem', padding: '1rem',
            }}
          >
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ type: 'spring', bounce: 0.4 }}
              onClick={e => e.stopPropagation()}
              style={{
                position: 'relative',
                width: 'min(340px, 88vw)',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 12px 60px rgba(255,215,0,0.35), 0 0 0 3px rgba(255,215,0,0.4)',
                aspectRatio: '9/16',
                background: '#000',
              }}
            >
              {/* Native HTML5 video — no branding, no ads, instant play */}
              <video
                src="/video_surprise.mp4"
                autoPlay
                loop
                playsInline
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  borderRadius: '24px',
                }}
              />

              {/* Close button */}
              <button
                onClick={handleClose}
                style={{
                  position: 'absolute', top: '12px', right: '12px', zIndex: 10,
                  background: 'rgba(0,0,0,0.55)', border: '1.5px solid rgba(255,255,255,0.25)',
                  borderRadius: '50%', width: '34px', height: '34px',
                  color: '#fff', fontSize: '0.95rem', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  backdropFilter: 'blur(6px)',
                }}
              >✕</button>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              style={{
                color: 'rgba(255,255,255,0.45)', fontSize: '0.78rem',
                fontStyle: 'italic', textAlign: 'center', margin: 0,
              }}
            >
              tap outside to close ✨
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ── MAIN APP ── */
export default function App() {
  const [phase,setPhase]=useState('envelope');
  const [loaded,setLoaded]=useState(false);
  const [viewPhoto,setViewPhoto]=useState(null);
  const [openedGifts,setOpenedGifts]=useState(new Set());
  const globalAudioRef = useRef(null);
  const handleBlow=useCallback(()=>{setPhase('revealed');fireConfetti();},[]);

  const ALL_GIFTS = ['starmap','newspaper','minigame','horoscope','puzzle','scratchcard'];
  const allOpened = ALL_GIFTS.every(g => openedGifts.has(g));

  const markGiftOpened = (id) => setOpenedGifts(prev => new Set([...prev, id]));
  const goToGift = (id) => { markGiftOpened(id); setPhase(id); };

  if(!loaded) return <AnimatePresence><Preloader key="pre" onDone={()=>setLoaded(true)}/></AnimatePresence>;

  return (
    <div className="app-root">
      <AudioManager phase={phase} audioRef={globalAudioRef} allOpened={allOpened}/>
      <Starfield/>
      <div className="particles-bg" aria-hidden="true">
        {[...Array(18)].map((_,i)=><span key={i} className={`particle particle-${i%6}`} style={{left:`${(i*17+5)%100}%`,animationDelay:`${(i*1.3)%8}s`,animationDuration:`${7+(i*.7)%6}s`}}/>)}
      </div>



      {/* Progress dots — always visible on main journey */}
      <ProgressDots phase={phase}/>

      {/* Fullscreen photo viewer */}
      <AnimatePresence>
        {viewPhoto&&<PhotoViewer key="pv" src={viewPhoto.src} alt={viewPhoto.alt} onClose={()=>setViewPhoto(null)}/>}
      </AnimatePresence>

      <AnimatePresence mode="wait">

        {phase==='envelope'&&<motion.div key="e" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,y:-80}}><EnvelopePhase onOpen={()=>setPhase('question')}/></motion.div>}
        {phase==='question'&&<motion.div key="q" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:.8}}><QuestionPhase onYes={()=>setPhase('welcome')}/></motion.div>}
        {phase==='welcome'&&(
          <motion.div key="w" initial={{opacity:0,y:60}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:.85}} transition={{type:'spring',stiffness:120}} className="panel welcome-panel">
            <div style={{display:'flex',gap:'1rem',alignItems:'flex-end',justifyContent:'center'}}>
              <motion.div animate={{y:[0,-12,0]}} transition={{repeat:Infinity,duration:2}}><Bubu size={100}/></motion.div>
              <motion.img src={bunnyDp} alt="bunny" style={{width:'80px',height:'80px',borderRadius:'50%',objectFit:'cover',border:'3px solid #FFB7C5',boxShadow:'0 4px 20px rgba(233,30,140,.3)',marginBottom:'8px'}} animate={{y:[0,-8,0]}} transition={{repeat:Infinity,duration:1.8,delay:.5}}/>
              <motion.div animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:1.9,delay:.3}}><Dudu size={80}/></motion.div>
            </div>
            <h1 className="title-gradient">Happy Birthday, Sweetheart! 💕</h1>
            <p className="subtitle">16 June 2006 · A day the world got a little brighter 🌸</p>
            <BirthdayCountdown/>
            <button className="btn-primary" onClick={()=>setPhase('memory')}>Open the Gift 🎀</button>
          </motion.div>
        )}
        {phase==='memory'&&(
          <motion.div key="m" initial={{opacity:0,x:80}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-80}} transition={{type:'spring',stiffness:100}} className="panel memory-panel">
            <div style={{display:'flex',gap:'.5rem',justifyContent:'center'}}>
              <motion.div animate={{rotate:[0,8,-8,0]}} transition={{repeat:Infinity,duration:3}}><Bubu size={60}/></motion.div>
              <motion.div animate={{rotate:[0,-6,6,0]}} transition={{repeat:Infinity,duration:2.5,delay:.4}}><Dudu size={48}/></motion.div>
            </div>
            <h2 className="section-title">A Journey in Time 🌿</h2>
            <p className="section-sub">Look how far you've come… (tap cards to flip!)</p>
            <div className="then-now-row">
              <PolaroidCard photo={childhoodPhoto} alt="Young Shagun" tag="Then 🌱" tagClass="then-tag" caption="Little princess twirling in her red dress! 👑" backMsg="A tiny queen with a crown, twirling like the whole world was her stage. This princess energy never left! 👑🌸" rotate={-4} delay={.2} onViewFull={()=>setViewPhoto({src:childhoodPhoto,alt:'Young Shagun'})}/>
              <motion.div className="arrow-between" initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{delay:.5}}>→</motion.div>
              <PolaroidCard photo={nowPhoto} alt="Shagun now" tag="Now ✨" tagClass="now-tag" caption="Same innocent smile, just a little more magic. 🦋" backMsg="Still that same magic, just in a more beautiful form. Truly extraordinary. 🌟✨" rotate={4} delay={.4} onViewFull={()=>setViewPhoto({src:nowPhoto,alt:'Shagun now'})}/>
            </div>
            <motion.button className="btn-primary" onClick={()=>setPhase('celebration')} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}>Now let's celebrate! 🎂</motion.button>
          </motion.div>
        )}
        {phase==='celebration'&&<motion.div key="cel" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:.8}}><CelebrationPhase onContinue={()=>setPhase('lets_cut_cake')}/></motion.div>}
        {phase==='lets_cut_cake'&&<motion.div key="lcc" initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} exit={{opacity:0,scale:0.8}} transition={{type:'spring'}}><LetsCutCakePhase onContinue={()=>setPhase('cake')}/></motion.div>}
        {phase==='cake'&&<CakePhase key="ck" onBlow={handleBlow}/>}
        {phase==='revealed'&&<RevealPhase key="rv" onOpenGifts={()=>setPhase('gifts')}/>}

        {/* ── GIFT PHASES ── */}
        {phase==='gifts' && allOpened && <AllGiftsOpenedPhase key="all" onRestart={()=>setPhase('gifts')}/>}
        {phase==='gifts' && !allOpened && <GiftsPhase key="gf" onSelect={goToGift} openedGifts={openedGifts}/>}
        {phase==='starmap'&&<StarMapPhase key="sm" onBack={()=>{markGiftOpened('starmap');setPhase('gifts');}}/>}
        {phase==='newspaper'&&<NewspaperPhase key="np" onBack={()=>{markGiftOpened('newspaper');setPhase('gifts');}}/>}
        {phase==='minigame'&&<MiniGamePhase key="mg" onBack={()=>{markGiftOpened('minigame');setPhase('gifts');}}/>}
        {phase==='horoscope'&&<HoroscopePhase key="hs" onBack={()=>{markGiftOpened('horoscope');setPhase('gifts');}}/>}
        {phase==='puzzle'&&<PuzzlePhase key="pz" onBack={()=>{ markGiftOpened('puzzle'); if(globalAudioRef.current) globalAudioRef.current.volume=0.5; setPhase('gifts'); }} onStart={()=>{ if(globalAudioRef.current) { globalAudioRef.current.volume=0; } }}/>}
        {phase==='scratchcard'&&<ScratchCardPhase key="sc" onBack={()=>{markGiftOpened('scratchcard');setPhase('gifts');}}/>}
      </AnimatePresence>
    </div>
  );
}

