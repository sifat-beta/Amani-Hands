import { useRouter } from 'next/router';
import { useGame } from '../context/GameContext';
import { DAILY_PACKS } from '../lib/gameData';
import Head from 'next/head';

const GAMES = [
  { id:'alphabet', route:'/alphabet', emoji:'🔤', title:'Letter Quiz',    sub:'A to Z · 26 rounds',     bg:'linear-gradient(135deg,#1565C0,#42A5F5)', shadow:'rgba(21,101,192,0.35)' },
  { id:'numbers',  route:'/numbers',  emoji:'🔢', title:'Count & Pick',   sub:'1 to 20 · 20 rounds',    bg:'linear-gradient(135deg,#E65100,#FFA726)', shadow:'rgba(230,81,0,0.35)'   },
  { id:'shapes',   route:'/shapes',   emoji:'🔷', title:'Shape Quest',    sub:'12 shapes · 24 rounds',  bg:'linear-gradient(135deg,#6A1B9A,#AB47BC)', shadow:'rgba(106,27,154,0.35)' },
  { id:'colors',   route:'/colors',   emoji:'🎨', title:'Color World',    sub:'10 colors · 30 rounds',  bg:'linear-gradient(135deg,#2E7D32,#66BB6A)', shadow:'rgba(46,125,50,0.35)'  },
  { id:'animals',  route:'/animals',  emoji:'🐾', title:'Animal Kingdom', sub:'20 animals · 40 rounds', bg:'linear-gradient(135deg,#AD1457,#F06292)', shadow:'rgba(173,20,87,0.35)'  },
  { id:'shadow',   route:'/shadow',   emoji:'🌑', title:'Shadow Match',   sub:'Drag to shadow',         bg:'linear-gradient(135deg,#37474F,#78909C)', shadow:'rgba(55,71,79,0.35)'   },
  { id:'trace',    route:'/trace',    emoji:'✏️', title:'Trace Letters',  sub:'A to Z · 26 letters',    bg:'linear-gradient(135deg,#F57F17,#FFCA28)', shadow:'rgba(245,127,23,0.35)' },
];

function getTodayPack() {
  const d = new Date();
  const start = new Date(d.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((d - start) / 86400000);
  return DAILY_PACKS[dayOfYear % 20];
}

export default function Home() {
  const router = useRouter();
  const { stars, completed, mounted } = useGame();
  const pack = getTodayPack();

  return (
    <>
      <Head>
        <title>Tiny Minds Playland 🌟</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />
      </Head>

      <div style={{
        minHeight: '100vh',
        background: '#52CC8A',
        display: 'flex',
        justifyContent: 'center',
      }}>
        <div style={{
          width: '100%',
          maxWidth: 480,
          minHeight: '100vh',
          background: 'linear-gradient(180deg,#87D4F5 0%,#52CC8A 38%,#3A9E6A 100%)',
          fontFamily: 'Nunito, sans-serif',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <Cloud s={{ top:22, left:'4%',  width:110, height:40 }} />
          <Cloud s={{ top:10, right:'6%', width:130, height:46 }} />
          <Cloud s={{ top:62, left:'36%', width:80,  height:30 }} />

          {/* Header */}
          <div style={{
            display:'flex', alignItems:'center', justifyContent:'space-between',
            padding:'20px 20px 10px',
          }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <FoxAvatar size={46}/>
              <div>
                <div style={{fontSize:13,fontWeight:700,color:'rgba(255,255,255,0.85)'}}>Hello there!</div>
                <div style={{fontSize:17,fontWeight:900,color:'white',lineHeight:1}}>Let&apos;s Play! 🎉</div>
              </div>
            </div>
            <div style={{
              background:'rgba(255,255,255,0.92)', borderRadius:28,
              padding:'9px 18px', fontWeight:900, fontSize:18, color:'#1B3A2A',
              boxShadow:'0 4px 14px rgba(0,0,0,0.12)',
            }}>⭐ {mounted ? stars : 0}</div>
          </div>

          {/* Daily Pack Banner */}
          <div style={{padding:'0 18px 16px'}}>
            <div style={{
              background:'linear-gradient(135deg,#1B5E20,#2E7D32,#43A047)',
              borderRadius:28, padding:'20px 22px',
              boxShadow:'0 8px 0 rgba(0,60,0,0.3), 0 12px 32px rgba(0,0,0,0.2)',
              position:'relative', overflow:'hidden',
            }}>
              <div style={{position:'absolute',right:14,top:8,fontSize:58,opacity:0.13}}>🌟</div>
              <div style={{position:'absolute',right:58,bottom:4,fontSize:38,opacity:0.11}}>🎈</div>
              <div style={{fontSize:12,fontWeight:800,color:'rgba(255,255,255,0.72)',letterSpacing:1.5,textTransform:'uppercase',marginBottom:6}}>
                ✨ Today&apos;s Adventure — Day {pack.day}
              </div>
              <div style={{fontWeight:900,fontSize:22,color:'white',marginBottom:12,lineHeight:1.25}}>
                Play Today&apos;s Pack!
              </div>
              <div style={{display:'flex',gap:7,flexWrap:'wrap',marginBottom:14}}>
                {[`Letter ${pack.letters[0]}`,`Number ${pack.number}`,pack.shape,pack.color,pack.animal].map((tag,i)=>(
                  <span key={i} style={{background:'rgba(255,255,255,0.2)',borderRadius:20,padding:'4px 12px',fontSize:12,fontWeight:800,color:'white'}}>{tag}</span>
                ))}
              </div>
              <PressButton onClick={() => router.push('/alphabet')} label="Let&apos;s Go! 🚀"/>
            </div>
          </div>

          {/* Section heading */}
          <div style={{padding:'0 20px 12px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
            <div style={{fontWeight:900,fontSize:18,color:'white'}}>All Games</div>
            <div style={{background:'rgba(255,255,255,0.2)',borderRadius:20,padding:'4px 12px',fontSize:13,fontWeight:800,color:'white'}}>
              {mounted ? completed.length : 0}/{GAMES.length} done
            </div>
          </div>

          {/* Games grid */}
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,padding:'0 18px 100px'}}>
            {GAMES.map((g,i) => (
              <GameCard key={g.id} game={g} done={completed.includes(g.id)} delay={i*0.06} onClick={()=>router.push(g.route)}/>
            ))}
          </div>

          {/* Bottom nav */}
          <div style={{
            position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)',
            width:'100%', maxWidth:480,
            background:'rgba(255,255,255,0.97)', borderTop:'2px solid rgba(0,0,0,0.06)',
            display:'flex', justifyContent:'space-around', alignItems:'center',
            padding:'10px 0 14px', zIndex:100,
          }}>
            {[{icon:'🏠',label:'Home',active:true},{icon:'⭐',label:'Progress',active:false},{icon:'❤️',label:'Favourites',active:false}].map(nav=>(
              <button key={nav.icon} style={{background:'none',border:'none',cursor:'pointer',display:'flex',flexDirection:'column',alignItems:'center',gap:3,opacity:nav.active?1:0.45}}>
                <span style={{fontSize:22}}>{nav.icon}</span>
                <span style={{fontSize:11,fontWeight:800,color:nav.active?'#2E7D32':'#666',fontFamily:'Nunito,sans-serif'}}>{nav.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function PressButton({ onClick, label }) {
  return (
    <button onClick={onClick} style={{
      background:'#FFD93D', border:'none', borderRadius:30,
      padding:'12px 28px', fontFamily:'Nunito,sans-serif',
      fontWeight:900, fontSize:17, color:'#7A4400',
      cursor:'pointer', boxShadow:'0 5px 0 #C07B00', transition:'all 0.1s',
    }}
      onPointerDown={e=>{e.currentTarget.style.transform='translateY(4px)';e.currentTarget.style.boxShadow='0 1px 0 #C07B00';}}
      onPointerUp={e=>{e.currentTarget.style.transform='';e.currentTarget.style.boxShadow='0 5px 0 #C07B00';}}
    >Let&apos;s Go! 🚀</button>
  );
}

function GameCard({ game, done, delay, onClick }) {
  return (
    <div onClick={onClick} style={{
      background:game.bg, borderRadius:24, padding:'20px 16px 18px',
      cursor:'pointer', position:'relative', overflow:'hidden',
      boxShadow:`0 6px 0 ${game.shadow}, 0 10px 28px ${game.shadow}`,
      animation:`slideUp 0.5s ${delay}s ease-out both`,
      transition:'transform 0.12s', minHeight:130,
      display:'flex', flexDirection:'column', justifyContent:'flex-end',
    }}
      onPointerDown={e=>e.currentTarget.style.transform='scale(0.95) translateY(3px)'}
      onPointerUp={e=>e.currentTarget.style.transform=''}
      onPointerLeave={e=>e.currentTarget.style.transform=''}
    >
      {done&&<div style={{position:'absolute',top:10,right:10,background:'rgba(255,255,255,0.25)',borderRadius:14,padding:'2px 8px',fontSize:12,fontWeight:900,color:'white'}}>✅</div>}
      <div style={{fontSize:38,marginBottom:6}}>{game.emoji}</div>
      <div style={{fontWeight:900,fontSize:15,color:'white',lineHeight:1.2}}>{game.title}</div>
      <div style={{fontSize:11,color:'rgba(255,255,255,0.75)',fontWeight:700,marginTop:2}}>{game.sub}</div>
    </div>
  );
}

function Cloud({ s }) {
  return (
    <div style={{position:'absolute',background:'rgba(255,255,255,0.82)',borderRadius:50,...s}}>
      <div style={{position:'absolute',background:'rgba(255,255,255,0.82)',borderRadius:'50%',width:'55%',height:'170%',top:'-38%',left:'12%'}}/>
      <div style={{position:'absolute',background:'rgba(255,255,255,0.82)',borderRadius:'50%',width:'40%',height:'140%',top:'-22%',right:'12%'}}/>
    </div>
  );
}

function FoxAvatar({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="48" fill="#F57C00"/>
      <polygon points="16,34 30,6 46,32" fill="#E65100"/>
      <polygon points="54,32 70,6 84,34" fill="#E65100"/>
      <polygon points="21,32 30,12 41,30" fill="#FFCC80"/>
      <polygon points="59,30 70,12 79,32" fill="#FFCC80"/>
      <ellipse cx="50" cy="68" rx="22" ry="16" fill="#FFCC80"/>
      <circle cx="36" cy="50" r="8" fill="white"/><circle cx="64" cy="50" r="8" fill="white"/>
      <circle cx="38" cy="51" r="5" fill="#111"/><circle cx="66" cy="51" r="5" fill="#111"/>
      <circle cx="39" cy="49" r="2" fill="white"/><circle cx="67" cy="49" r="2" fill="white"/>
      <ellipse cx="50" cy="64" rx="5" ry="3.5" fill="#37474F"/>
      <path d="M43 70 Q50 75 57 70" stroke="#37474F" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="30" cy="64" r="7" fill="#FF8A65" opacity="0.5"/>
      <circle cx="70" cy="64" r="7" fill="#FF8A65" opacity="0.5"/>
    </svg>
  );
}
