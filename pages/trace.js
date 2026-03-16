import { useState, useRef, useEffect, useCallback } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Celebration from '../components/Celebration';
import { useGame } from '../context/GameContext';
import { playSuccess, playCelebration, playTap } from '../lib/sounds';

const TRAIL_COLORS = ['#FF6B6B','#FFD93D','#4ECDC4','#C084FC','#54A0FF','#FF9F43','#43D17A'];

const LETTERS = [
  { letter:'A', color:'#E53935', hint:'Two lines meet at the top, then a bridge!',
    guide:[[[0.25,0.85],[0.5,0.14],[0.75,0.85]],[[0.35,0.57],[0.65,0.57]]] },
  { letter:'B', color:'#1565C0', hint:'A tall line, then two bumps on the right!',
    guide:[[[0.32,0.14],[0.32,0.86]],[[0.32,0.14],[0.60,0.14],[0.68,0.22],[0.68,0.44],[0.60,0.5],[0.32,0.5]],[[0.32,0.5],[0.65,0.5],[0.74,0.60],[0.74,0.77],[0.65,0.86],[0.32,0.86]]] },
  { letter:'C', color:'#F57C00', hint:'A big smooth curve like a moon!',
    guide:[[[0.72,0.28],[0.55,0.14],[0.34,0.18],[0.21,0.36],[0.19,0.5],[0.21,0.64],[0.34,0.82],[0.55,0.86],[0.72,0.78]]] },
  { letter:'D', color:'#6D4C41', hint:'A straight line, then a big curve!',
    guide:[[[0.32,0.14],[0.32,0.86]],[[0.32,0.14],[0.56,0.14],[0.76,0.28],[0.80,0.50],[0.76,0.72],[0.56,0.86],[0.32,0.86]]] },
  { letter:'E', color:'#2E7D32', hint:'Three lines coming off a tall line!',
    guide:[[[0.67,0.14],[0.28,0.14],[0.28,0.86],[0.67,0.86]],[[0.28,0.50],[0.60,0.50]]] },
  { letter:'F', color:'#7B1FA2', hint:'Like E but open at the bottom!',
    guide:[[[0.67,0.14],[0.28,0.14],[0.28,0.86]],[[0.28,0.50],[0.60,0.50]]] },
  { letter:'G', color:'#00897B', hint:'A big curve that closes halfway!',
    guide:[[[0.72,0.28],[0.55,0.14],[0.34,0.18],[0.21,0.36],[0.19,0.5],[0.21,0.64],[0.34,0.82],[0.55,0.86],[0.72,0.82],[0.72,0.55],[0.52,0.55]]] },
  { letter:'H', color:'#0277BD', hint:'Two tall lines connected by a bridge!',
    guide:[[[0.28,0.14],[0.28,0.86]],[[0.72,0.14],[0.72,0.86]],[[0.28,0.50],[0.72,0.50]]] },
  { letter:'I', color:'#AD1457', hint:'One tall line in the middle!',
    guide:[[[0.5,0.14],[0.5,0.86]],[[0.32,0.14],[0.68,0.14]],[[0.32,0.86],[0.68,0.86]]] },
  { letter:'J', color:'#558B2F', hint:'A line that curves at the bottom!',
    guide:[[[0.64,0.14],[0.64,0.72],[0.56,0.83],[0.44,0.86],[0.33,0.82],[0.27,0.72]],[[0.48,0.14],[0.78,0.14]]] },
  { letter:'K', color:'#E65100', hint:'A tall line with two arms!',
    guide:[[[0.28,0.14],[0.28,0.86]],[[0.28,0.50],[0.72,0.14]],[[0.28,0.50],[0.72,0.86]]] },
  { letter:'L', color:'#283593', hint:'A tall line with a foot!',
    guide:[[[0.32,0.14],[0.32,0.86],[0.68,0.86]]] },
  { letter:'M', color:'#880E4F', hint:'Two tall lines with a mountain in the middle!',
    guide:[[[0.18,0.86],[0.18,0.14],[0.50,0.58],[0.82,0.14],[0.82,0.86]]] },
  { letter:'N', color:'#4A148C', hint:'Two tall lines connected by a diagonal!',
    guide:[[[0.22,0.86],[0.22,0.14],[0.72,0.86],[0.72,0.14]]] },
  { letter:'O', color:'#BF360C', hint:'A big round circle!',
    guide:[[[0.50,0.14],[0.72,0.20],[0.82,0.38],[0.82,0.62],[0.72,0.80],[0.50,0.86],[0.28,0.80],[0.18,0.62],[0.18,0.38],[0.28,0.20],[0.50,0.14]]] },
  { letter:'P', color:'#00695C', hint:'A tall line with a bump on top!',
    guide:[[[0.32,0.86],[0.32,0.14],[0.60,0.14],[0.70,0.22],[0.70,0.44],[0.60,0.52],[0.32,0.52]]] },
  { letter:'Q', color:'#F57F17', hint:'A circle with a little tail!',
    guide:[[[0.50,0.14],[0.72,0.20],[0.82,0.38],[0.82,0.62],[0.72,0.80],[0.50,0.86],[0.28,0.80],[0.18,0.62],[0.18,0.38],[0.28,0.20],[0.50,0.14]],[[0.58,0.70],[0.76,0.86]]] },
  { letter:'R', color:'#6D4C41', hint:'Like P but with a leg sticking out!',
    guide:[[[0.32,0.86],[0.32,0.14],[0.60,0.14],[0.70,0.22],[0.70,0.44],[0.60,0.52],[0.32,0.52]],[[0.46,0.52],[0.72,0.86]]] },
  { letter:'S', color:'#1565C0', hint:'A wiggly snake shape!',
    guide:[[[0.70,0.22],[0.55,0.14],[0.34,0.16],[0.22,0.28],[0.24,0.42],[0.38,0.50],[0.62,0.58],[0.76,0.68],[0.74,0.82],[0.58,0.86],[0.34,0.84],[0.22,0.76]]] },
  { letter:'T', color:'#B71C1C', hint:'A tall line with a hat on top!',
    guide:[[[0.18,0.14],[0.82,0.14]],[[0.50,0.14],[0.50,0.86]]] },
  { letter:'U', color:'#37474F', hint:'Two tall lines with a curved bottom!',
    guide:[[[0.24,0.14],[0.24,0.68],[0.32,0.80],[0.50,0.86],[0.68,0.80],[0.76,0.68],[0.76,0.14]]] },
  { letter:'V', color:'#1B5E20', hint:'Two lines going down to a point!',
    guide:[[[0.22,0.14],[0.50,0.86],[0.78,0.14]]] },
  { letter:'W', color:'#4A148C', hint:'Like V but with two valleys!',
    guide:[[[0.14,0.14],[0.30,0.86],[0.50,0.50],[0.70,0.86],[0.86,0.14]]] },
  { letter:'X', color:'#E65100', hint:'Two lines crossing in the middle!',
    guide:[[[0.24,0.14],[0.76,0.86]],[[0.76,0.14],[0.24,0.86]]] },
  { letter:'Y', color:'#880E4F', hint:'Two arms joining a single stem!',
    guide:[[[0.22,0.14],[0.50,0.52]],[[0.78,0.14],[0.50,0.52]],[[0.50,0.52],[0.50,0.86]]] },
  { letter:'Z', color:'#0277BD', hint:'A line at top, a diagonal, then a line at bottom!',
    guide:[[[0.22,0.14],[0.78,0.14],[0.22,0.86],[0.78,0.86]]] },
];

const CW = 340, CH = 380;

export default function TracePage() {
  const router = useRouter();
  const { addStars, markComplete, stars } = useGame();
  const canvasRef = useRef(null);
  const trailRef = useRef([]);
  const drawingRef = useRef(false);
  const coverageRef = useRef(new Set());
  const colorIdxRef = useRef(0);

  const [round, setRound] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [fillPct, setFillPct] = useState(0);

  const r = LETTERS[round];

  const redraw = useCallback((ri) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const lr = LETTERS[ri];
    ctx.clearRect(0, 0, CW, CH);
    ctx.fillStyle = '#FFFEF7';
    ctx.fillRect(0, 0, CW, CH);

    // Guide path (dashed)
    ctx.save();
    ctx.setLineDash([18, 10]);
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = `${lr.color}22`;
    lr.guide.forEach(stroke => {
      ctx.beginPath();
      stroke.forEach(([fx, fy], i) => {
        i === 0 ? ctx.moveTo(fx*CW, fy*CH) : ctx.lineTo(fx*CW, fy*CH);
      });
      ctx.stroke();
    });
    ctx.restore();

    // Arrows
    ctx.save();
    ctx.strokeStyle = `${lr.color}50`;
    ctx.lineWidth = 3;
    ctx.setLineDash([]);
    lr.guide.forEach(stroke => {
      for (let i = 1; i < stroke.length; i++) {
        const x1=stroke[i-1][0]*CW,y1=stroke[i-1][1]*CH;
        const x2=stroke[i][0]*CW,y2=stroke[i][1]*CH;
        const mx=(x1+x2)/2,my=(y1+y2)/2;
        const angle=Math.atan2(y2-y1,x2-x1);
        ctx.beginPath();
        ctx.moveTo(mx-Math.cos(angle)*10,my-Math.sin(angle)*10);
        ctx.lineTo(mx+Math.cos(angle)*10,my+Math.sin(angle)*10);
        ctx.moveTo(mx+Math.cos(angle)*10,my+Math.sin(angle)*10);
        ctx.lineTo(mx+Math.cos(angle+2.36)*7,my+Math.sin(angle+2.36)*7);
        ctx.moveTo(mx+Math.cos(angle)*10,my+Math.sin(angle)*10);
        ctx.lineTo(mx+Math.cos(angle-2.36)*7,my+Math.sin(angle-2.36)*7);
        ctx.stroke();
      }
    });
    ctx.restore();

    // START dot
    const sp = lr.guide[0][0];
    ctx.beginPath();
    ctx.arc(sp[0]*CW, sp[1]*CH, 18, 0, Math.PI*2);
    ctx.fillStyle = lr.color;
    ctx.fill();
    ctx.fillStyle = 'white';
    ctx.font = 'bold 10px Nunito,sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('START', sp[0]*CW, sp[1]*CH);

    // Trail
    const trail = trailRef.current;
    for (let i = 1; i < trail.length; i++) {
      const p=trail[i],pv=trail[i-1];
      ctx.beginPath();
      ctx.moveTo(pv.x,pv.y);
      ctx.lineTo(p.x,p.y);
      ctx.strokeStyle=p.color;
      ctx.lineWidth=24;
      ctx.lineCap='round';
      ctx.setLineDash([]);
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    setIsDone(false); setFillPct(0);
    trailRef.current=[]; coverageRef.current=new Set(); colorIdxRef.current=0;
    redraw(round);
  }, [round, redraw]);

  const checkCoverage = useCallback((x, y) => {
    const lr = LETTERS[round];

    // ── Only count this point if it's within 36px of any guide segment ──
    let nearPath = false;
    outer: for (const stroke of lr.guide) {
      for (let i = 1; i < stroke.length; i++) {
        const x1 = stroke[i-1][0]*CW, y1 = stroke[i-1][1]*CH;
        const x2 = stroke[i][0]*CW,   y2 = stroke[i][1]*CH;
        // Distance from point to segment
        const dx = x2-x1, dy = y2-y1;
        const lenSq = dx*dx + dy*dy;
        let t = lenSq > 0 ? ((x-x1)*dx + (y-y1)*dy) / lenSq : 0;
        t = Math.max(0, Math.min(1, t));
        const dist = Math.hypot(x - (x1+t*dx), y - (y1+t*dy));
        if (dist < 36) { nearPath = true; break outer; }
      }
    }
    if (nearPath) {
      coverageRef.current.add(`${Math.round(x/8)},${Math.round(y/8)}`);
    }

    // ── Total guide cells expected ──
    let total = 0;
    lr.guide.forEach(stroke => {
      for (let i = 1; i < stroke.length; i++) {
        const x1=stroke[i-1][0]*CW, y1=stroke[i-1][1]*CH;
        const x2=stroke[i][0]*CW,   y2=stroke[i][1]*CH;
        total += Math.max(1, Math.ceil(Math.hypot(x2-x1, y2-y1) / 8));
      }
    });

    // ── No inflation — raw percentage, threshold 70% ──
    const pct = Math.min(100, Math.round(coverageRef.current.size / Math.max(total, 1) * 100));
    setFillPct(pct);
    return pct;
  }, [round]);

  const getPt = (e) => {
    const canvas=canvasRef.current;
    const rect=canvas.getBoundingClientRect();
    const sx=CW/rect.width,sy=CH/rect.height;
    const src=e.touches?e.touches[0]:e;
    return {x:(src.clientX-rect.left)*sx,y:(src.clientY-rect.top)*sy};
  };

  const onStart = useCallback((e) => {
    if(isDone) return; e.preventDefault();
    drawingRef.current=true;
    colorIdxRef.current=(colorIdxRef.current+1)%TRAIL_COLORS.length;
    const pt=getPt(e);
    trailRef.current.push({...pt,color:TRAIL_COLORS[colorIdxRef.current]});
    playTap();
  },[isDone]);

  const onMove = useCallback((e) => {
    if(!drawingRef.current||isDone) return; e.preventDefault();
    const pt=getPt(e);
    const color=TRAIL_COLORS[colorIdxRef.current];
    trailRef.current.push({...pt,color});
    const canvas=canvasRef.current;
    const ctx=canvas.getContext('2d');
    const trail=trailRef.current;
    if(trail.length>=2){
      const prev=trail[trail.length-2];
      ctx.beginPath();ctx.moveTo(prev.x,prev.y);ctx.lineTo(pt.x,pt.y);
      ctx.strokeStyle=color;ctx.lineWidth=24;ctx.lineCap='round';ctx.setLineDash([]);ctx.stroke();
    }
    const pct=checkCoverage(pt.x,pt.y);
    if (pct >= 70 && !isDone) {
      drawingRef.current=false;
      playSuccess();
      setIsDone(true);
      setTimeout(()=>{
        if(round>=LETTERS.length-1){ addStars(3); markComplete('trace'); playCelebration(); setCelebrate(true); }
        else setRound(p=>p+1);
      },900);
    }
  },[isDone,checkCoverage,round,addStars,markComplete]);

  const onEnd = useCallback(()=>{drawingRef.current=false;},[]);

  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas) return;
    canvas.addEventListener('touchstart',onStart,{passive:false});
    canvas.addEventListener('touchmove',onMove,{passive:false});
    canvas.addEventListener('touchend',onEnd);
    return()=>{ canvas.removeEventListener('touchstart',onStart); canvas.removeEventListener('touchmove',onMove); canvas.removeEventListener('touchend',onEnd); };
  },[onStart,onMove,onEnd]);

  return (
    <>
      <Head><title>Trace Letters ✏️</title></Head>
      <div style={{
        maxWidth:480,margin:'0 auto',
        minHeight:'100vh',
        background:'linear-gradient(180deg,#87D4F5 0%,#52CC8A 42%,#3A9E6A 100%)',
        fontFamily:'Nunito,sans-serif',
        display:'flex',flexDirection:'column',alignItems:'center',
        position:'relative',overflow:'hidden',
      }}>
        {/* Header */}
        <div style={{width:'100%',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 18px',zIndex:50}}>
          <button onClick={()=>router.push('/')} style={{background:'rgba(255,255,255,0.92)',border:'none',borderRadius:'50%',width:46,height:46,fontSize:20,cursor:'pointer',boxShadow:'0 3px 10px rgba(0,0,0,0.15)',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
          <div style={{background:'rgba(255,255,255,0.92)',borderRadius:24,padding:'8px 18px',fontWeight:900,fontSize:17,color:'#1B3A2A',boxShadow:'0 3px 10px rgba(0,0,0,0.12)'}}>✏️ Trace Letters</div>
          <div style={{background:'rgba(255,255,255,0.92)',borderRadius:24,padding:'8px 14px',fontWeight:900,fontSize:17,color:'#1B3A2A',boxShadow:'0 3px 10px rgba(0,0,0,0.12)'}}>⭐ {stars}</div>
        </div>

        {/* Progress bar */}
        <div style={{width:'calc(100% - 36px)',height:10,background:'rgba(255,255,255,0.35)',borderRadius:10,overflow:'hidden',marginBottom:4}}>
          <div style={{height:'100%',background:'white',borderRadius:10,width:`${(round/LETTERS.length)*100}%`,transition:'width 0.4s'}}/>
        </div>
        <div style={{fontSize:13,fontWeight:700,color:'rgba(255,255,255,0.9)',alignSelf:'flex-end',paddingRight:18,marginBottom:8}}>
          {round+1} / {LETTERS.length}
        </div>

        {/* Big letter display */}
        <div style={{
          background:'rgba(255,255,255,0.94)',borderRadius:24,padding:'10px 32px',
          marginBottom:12,animation:'breathe 3s ease-in-out infinite',
          boxShadow:'0 4px 18px rgba(0,0,0,0.1)',
        }}>
          <span style={{fontSize:72,fontWeight:900,color:r.color,fontFamily:'Nunito,sans-serif',lineHeight:1}}>{r.letter}</span>
        </div>

        {/* Instruction */}
        <div style={{background:'rgba(255,255,255,0.9)',borderRadius:18,padding:'8px 20px',marginBottom:10,fontWeight:800,fontSize:14,color:'#1B3A2A',textAlign:'center',maxWidth:'90%'}}>
          {r.hint}
        </div>

        {/* Fill progress bar with label */}
        <div style={{ width:'calc(100% - 36px)', marginBottom:4 }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
            <span style={{ fontSize:12, fontWeight:800, color:'rgba(255,255,255,0.9)' }}>
              {fillPct < 30 ? '✏️ Start tracing!' : fillPct < 60 ? '🎨 Keep going!' : fillPct < 70 ? '⭐ Almost there!' : '✅ Done!'}
            </span>
            <span style={{ fontSize:12, fontWeight:800, color:'rgba(255,255,255,0.9)' }}>{fillPct}%</span>
          </div>
          <div style={{ height:10, background:'rgba(255,255,255,0.3)', borderRadius:10, overflow:'hidden' }}>
            <div style={{
              height:'100%', borderRadius:10,
              background: fillPct >= 70 ? '#4CAF50' : fillPct >= 50 ? '#FFD93D' : 'white',
              width:`${fillPct}%`, transition:'width 0.15s',
            }}/>
          </div>
        </div>

        {/* Canvas */}
        <div style={{
          borderRadius:22,overflow:'hidden',
          boxShadow:`0 12px 40px rgba(0,0,0,0.2)`,
          border:`5px solid ${r.color}`,
          width:'calc(100% - 36px)',
          maxWidth:380,
          touchAction:'none',
          position:'relative',
        }}>
          <canvas
            ref={canvasRef}
            width={CW} height={CH}
            onMouseDown={onStart}
            onMouseMove={(e)=>{if(e.buttons>0)onMove(e);}}
            onMouseUp={onEnd}
            style={{width:'100%',height:'auto',display:'block',touchAction:'none',cursor:'crosshair'}}
          />
          {isDone&&(
            <div style={{position:'absolute',inset:0,background:'rgba(76,175,80,0.2)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:72,animation:'pop 0.4s cubic-bezier(0.34,1.56,0.64,1)'}}>✅</div>
          )}
        </div>

        {/* Round dots */}
        <div style={{display:'flex',gap:6,marginTop:14,flexWrap:'wrap',justifyContent:'center',padding:'0 18px 28px',maxWidth:380}}>
          {LETTERS.map((_,i)=>(
            <div key={i} style={{width:11,height:11,borderRadius:'50%',background:i<round?'#FFD93D':i===round?'white':'rgba(255,255,255,0.3)',transform:i===round?'scale(1.45)':'scale(1)',transition:'all 0.3s'}}/>
          ))}
        </div>
      </div>
      <Celebration show={celebrate} message="✏️ All 26 letters!\n+3 Stars!" onDone={()=>setCelebrate(false)}/>
    </>
  );
}
