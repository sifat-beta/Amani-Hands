import { useState, useRef, useEffect, useCallback } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import Celebration from '../components/Celebration';
import { useGame } from '../context/GameContext';
import { playSuccess, playWrong, playCelebration } from '../lib/sounds';
import {
  Apple, Ant, Axe,
  Ball, Balloon, Bear,
  Cat, Car, Cup,
  Dog, Duck, Drum,
  Egg, Elephant, Eye,
  Fish, Flower, Frog,
} from '../components/svg/AlphabetObjects';

const ROUNDS = [
  { letter:'A', word:'Apple', letterColor:'#E53935', Object:Apple,
    shadows:[{id:'apple',Comp:Apple,correct:true},{id:'ant',Comp:Ant,correct:false},{id:'axe',Comp:Axe,correct:false}] },
  { letter:'B', word:'Ball',  letterColor:'#1565C0', Object:Ball,
    shadows:[{id:'balloon',Comp:Balloon,correct:false},{id:'ball',Comp:Ball,correct:true},{id:'bear',Comp:Bear,correct:false}] },
  { letter:'C', word:'Cat',   letterColor:'#F57C00', Object:Cat,
    shadows:[{id:'car',Comp:Car,correct:false},{id:'cat',Comp:Cat,correct:true},{id:'cup',Comp:Cup,correct:false}] },
  { letter:'D', word:'Dog',   letterColor:'#6D4C41', Object:Dog,
    shadows:[{id:'dog',Comp:Dog,correct:true},{id:'duck',Comp:Duck,correct:false},{id:'drum',Comp:Drum,correct:false}] },
  { letter:'E', word:'Egg',   letterColor:'#F9A825', Object:Egg,
    shadows:[{id:'elephant',Comp:Elephant,correct:false},{id:'egg',Comp:Egg,correct:true},{id:'eye',Comp:Eye,correct:false}] },
  { letter:'F', word:'Fish',  letterColor:'#0288D1', Object:Fish,
    shadows:[{id:'fish',Comp:Fish,correct:true},{id:'flower',Comp:Flower,correct:false},{id:'frog',Comp:Frog,correct:false}] },
];

export default function ShadowPage() {
  const router = useRouter();
  const { addStars, markComplete, stars } = useGame();
  const containerRef = useRef(null);
  const shadowRefs = useRef([null,null,null]);
  const dragOffsetRef = useRef({x:0,y:0});
  const homePosRef = useRef({x:0,y:0});

  const [round,setRound] = useState(0);
  const [objPos,setObjPos] = useState({x:0,y:0});
  const [isDragging,setIsDragging] = useState(false);
  const [result,setResult] = useState(null);
  const [correctIdx,setCorrectIdx] = useState(null);
  const [celebrate,setCelebrate] = useState(false);

  const r = ROUNDS[round];
  const ObjectComp = r.Object;

  const computeHome = useCallback(()=>{
    const c = containerRef.current; if(!c) return;
    const {width,height} = c.getBoundingClientRect();
    const pos = {x:width/2-75,y:height*0.62-75};
    homePosRef.current = pos; return pos;
  },[]);

  useEffect(()=>{ const p=computeHome(); if(p)setObjPos(p); },[round,computeHome]);
  const goHome = useCallback(()=>setObjPos({...homePosRef.current}),[]);

  const advance = useCallback(()=>{
    setResult(null); setCorrectIdx(null);
    if(round>=ROUNDS.length-1){ addStars(3); markComplete('shadow'); playCelebration(); setCelebrate(true); }
    else setRound(r=>r+1);
  },[round,addStars,markComplete]);

  const onPointerDown = useCallback((e)=>{
    if(result==='correct') return;
    e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId);
    const o=e.currentTarget.getBoundingClientRect();
    dragOffsetRef.current={x:e.clientX-o.left,y:e.clientY-o.top};
    setIsDragging(true);
  },[result]);

  const onPointerMove = useCallback((e)=>{
    if(!isDragging) return; e.preventDefault();
    const c=containerRef.current; if(!c) return;
    const cr=c.getBoundingClientRect();
    setObjPos({x:e.clientX-cr.left-dragOffsetRef.current.x,y:e.clientY-cr.top-dragOffsetRef.current.y});
  },[isDragging]);

  const onPointerUp = useCallback((e)=>{
    if(!isDragging) return; setIsDragging(false);
    const px=e.clientX,py=e.clientY;
    let hit=-1;
    shadowRefs.current.forEach((ref,i)=>{
      if(!ref) return;
      const rc=ref.getBoundingClientRect();
      if(px>=rc.left-22&&px<=rc.right+22&&py>=rc.top-22&&py<=rc.bottom+22) hit=i;
    });
    if(hit>=0){
      const shadow=r.shadows[hit];
      if(shadow.correct){
        playSuccess(); setResult('correct'); setCorrectIdx(hit);
        const sr=shadowRefs.current[hit].getBoundingClientRect();
        const cr=containerRef.current.getBoundingClientRect();
        setObjPos({x:sr.left-cr.left+sr.width/2-75,y:sr.top-cr.top+sr.height/2-75});
        setTimeout(advance,1300);
      } else { playWrong(); setResult('wrong'); goHome(); setTimeout(()=>setResult(null),700); }
    } else goHome();
  },[isDragging,r,advance,goHome]);

  return (
    <>
      <Head><title>Shadow Match 🌑</title></Head>
      <div style={{
        maxWidth:480,margin:'0 auto',
        minHeight:'100vh',
        background:'linear-gradient(180deg,#87D4F5 0%,#B3D9F5 54%,#5CB85C 54%,#3A8A3A 100%)',
        fontFamily:'Nunito,sans-serif',position:'relative',overflow:'hidden',
      }}>
        {/* Header */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 18px',zIndex:50,position:'relative'}}>
          <button onClick={()=>router.push('/')} style={{background:'rgba(255,255,255,0.92)',border:'none',borderRadius:'50%',width:46,height:46,fontSize:20,cursor:'pointer',boxShadow:'0 3px 10px rgba(0,0,0,0.15)',display:'flex',alignItems:'center',justifyContent:'center'}}>←</button>
          <div style={{background:'rgba(255,255,255,0.92)',borderRadius:24,padding:'8px 18px',fontWeight:900,fontSize:17,color:'#1B3A2A',boxShadow:'0 3px 10px rgba(0,0,0,0.12)'}}>🌑 Shadow Match</div>
          <div style={{background:'rgba(255,255,255,0.92)',borderRadius:24,padding:'8px 14px',fontWeight:900,fontSize:17,color:'#1B3A2A',boxShadow:'0 3px 10px rgba(0,0,0,0.12)'}}>⭐ {stars}</div>
        </div>

        {/* Instruction */}
        <div style={{textAlign:'center',padding:'0 18px 8px',position:'relative',zIndex:10}}>
          <div style={{background:'white',borderRadius:20,padding:'10px 22px',display:'inline-block',fontWeight:900,fontSize:17,color:'#1a3a5c',boxShadow:'0 3px 12px rgba(0,0,0,0.1)'}}>
            Drag <span style={{color:r.letterColor,fontSize:22}}>{r.Object===r.Object&&r.word}</span> to its shadow!
          </div>
        </div>

        {/* Game area */}
        <div ref={containerRef} style={{position:'relative',width:'100%',height:'calc(100vh - 140px)',touchAction:'none',overflow:'hidden'}}>
          {/* Shadows */}
          {r.shadows.map((sh,i)=>{
            const positions=[{left:'6%',top:'8%'},{left:'36%',top:'4%'},{left:'66%',top:'8%'}];
            const pos=positions[i];
            const isCorrectDone=result==='correct'&&correctIdx===i;
            return (
              <div key={sh.id} ref={el=>shadowRefs.current[i]=el} style={{
                position:'absolute',left:pos.left,top:pos.top,
                width:'clamp(100px,22vw,150px)',aspectRatio:'1',
                borderRadius:16,display:'flex',alignItems:'center',justifyContent:'center',
                background:isCorrectDone?'rgba(76,175,80,0.2)':'rgba(0,0,0,0.06)',
                border:`3px dashed ${isCorrectDone?'rgba(76,175,80,0.7)':'rgba(255,255,255,0.6)'}`,
                transition:'all 0.35s',padding:8,zIndex:4,
              }}>
                <sh.Comp shadow={!isCorrectDone}/>
              </div>
            );
          })}

          {/* Train car */}
          <div style={{position:'absolute',bottom:44,left:16,animation:'trainChug 0.4s ease-in-out infinite',zIndex:5}}>
            <TrainCar letter={r.letter} color={r.letterColor}/>
          </div>

          {/* Progress dots */}
          <div style={{position:'absolute',bottom:16,left:'50%',transform:'translateX(-50%)',display:'flex',gap:10,zIndex:10}}>
            {ROUNDS.map((_,i)=>(
              <div key={i} style={{width:13,height:13,borderRadius:'50%',background:i<round?'#FFD93D':i===round?'white':'rgba(255,255,255,0.35)',transform:i===round?'scale(1.45)':'scale(1)',boxShadow:i===round?'0 0 0 3px rgba(255,255,255,0.4)':'none',transition:'all 0.3s'}}/>
            ))}
          </div>

          {/* Draggable object */}
          <div
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            style={{
              position:'absolute',left:objPos.x,top:objPos.y,
              width:150,height:150,
              cursor:isDragging?'grabbing':'grab',
              zIndex:isDragging?500:20,touchAction:'none',
              transition:isDragging?'none':'left 0.45s cubic-bezier(0.34,1.56,0.64,1),top 0.45s cubic-bezier(0.34,1.56,0.64,1)',
              filter:isDragging?'drop-shadow(0 14px 28px rgba(0,0,0,0.3))':'drop-shadow(0 6px 14px rgba(0,0,0,0.18))',
              animation:result==='wrong'?'wiggle 0.45s ease':!isDragging&&result!=='correct'?'float 3s ease-in-out infinite':'none',
              transform:isDragging?'scale(1.1)':'scale(1)',
            }}
          ><ObjectComp shadow={false}/></div>

          {!isDragging&&result===null&&(
            <div style={{position:'absolute',left:objPos.x+75-14,top:objPos.y-38,fontSize:26,animation:'float 1.6s ease-in-out infinite',opacity:0.75,zIndex:5,pointerEvents:'none'}}>👆</div>
          )}
        </div>
      </div>
      <Celebration show={celebrate} message="🌑 Shadow Match done!\n+3 Stars!" onDone={()=>setCelebrate(false)}/>
    </>
  );
}

function TrainCar({letter,color}){
  return(
    <svg width="86" height="70" viewBox="0 0 86 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="11" width="76" height="42" rx="8" fill={color}/>
      <rect x="7" y="5" width="70" height="14" rx="5" fill="#FFD93D"/>
      <rect x="20" y="18" width="46" height="28" rx="5" fill="rgba(255,255,255,0.2)"/>
      <text x="43" y="38" textAnchor="middle" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="21" fill="white">{letter}</text>
      <circle cx="19" cy="57" r="10" fill="#1a3a5c"/><circle cx="67" cy="57" r="10" fill="#1a3a5c"/>
      <circle cx="19" cy="57" r="5" fill="#90A4AE"/><circle cx="67" cy="57" r="5" fill="#90A4AE"/>
    </svg>
  );
}
