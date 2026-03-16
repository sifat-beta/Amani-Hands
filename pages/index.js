import { useRouter } from 'next/router';
import { useGame } from '../context/GameContext';
import { DAILY_PACKS } from '../lib/gameData';
import Head from 'next/head';

/* ─── Game Card Icons (custom SVG, always crisp and colorful) ─── */

function IconLetterQuiz() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Big letter A */}
      <path d="M14 42 L28 12 L42 42" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="19" y1="32" x2="37" y2="32" stroke="white" strokeWidth="5" strokeLinecap="round"/>
      {/* Small dot accent */}
      <circle cx="44" cy="14" r="4" fill="#FFD93D"/>
    </svg>
  );
}

function IconCountPick() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Stars to count */}
      <polygon points="14,22 16.5,15 19,22 26,22 20.5,26.5 22.5,34 16.5,29.5 10.5,34 12.5,26.5 7,22" fill="#FFD93D"/>
      <polygon points="36,18 37.8,12.5 39.6,18 45,18 40.8,21.3 42.4,27 37.8,23.5 33.2,27 34.8,21.3 30.6,18" fill="#FFD93D"/>
      <polygon points="26,40 27.5,35 29,40 34,40 30.2,43 31.6,48 27.5,45 23.4,48 24.8,43 21,40" fill="#FFD93D"/>
      {/* Number badge */}
      <circle cx="44" cy="40" r="9" fill="white"/>
      <text x="44" y="44" textAnchor="middle" fontFamily="Nunito,sans-serif" fontWeight="900" fontSize="11" fill="#E65100">3</text>
    </svg>
  );
}

function IconShapeQuest() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Circle */}
      <circle cx="17" cy="18" r="9" fill="#FF6B6B"/>
      {/* Triangle */}
      <polygon points="39,10 50,30 28,30" fill="#FFD93D"/>
      {/* Square */}
      <rect x="9" y="31" width="16" height="16" rx="4" fill="#4ECDC4"/>
      {/* Star */}
      <polygon points="42,32 44,38 50,38 45.5,42 47,48 42,44.5 37,48 38.5,42 34,38 40,38" fill="white"/>
    </svg>
  );
}

function IconColorWorld() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Paint palette shape */}
      <ellipse cx="28" cy="30" rx="19" ry="17" fill="rgba(255,255,255,0.3)"/>
      <ellipse cx="28" cy="30" rx="19" ry="17" fill="none" stroke="white" strokeWidth="3"/>
      {/* Color dots */}
      <circle cx="18" cy="24" r="5" fill="#E53935"/>
      <circle cx="28" cy="18" r="5" fill="#FFD93D"/>
      <circle cx="38" cy="24" r="5" fill="#1565C0"/>
      <circle cx="38" cy="36" r="5" fill="#43A047"/>
      <circle cx="18" cy="36" r="5" fill="#E91E63"/>
      {/* Thumb hole */}
      <circle cx="33" cy="37" r="5" fill="rgba(255,255,255,0.4)"/>
      {/* Brush */}
      <rect x="36" y="8" width="5" height="18" rx="2.5" fill="white" transform="rotate(35 36 8)"/>
      <ellipse cx="44" cy="10" rx="3.5" ry="5" fill="#FFD93D" transform="rotate(35 44 10)"/>
    </svg>
  );
}

function IconAnimalKingdom() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Lion face */}
      {/* Mane */}
      {[0,40,80,120,160,200,240,280,320].map((a,i)=>{
        const r=a*Math.PI/180;
        return <ellipse key={i} cx={28+Math.cos(r)*17} cy={28+Math.sin(r)*17} rx="6" ry="8" fill="#FFB300" transform={`rotate(${a} ${28+Math.cos(r)*17} ${28+Math.sin(r)*17})`}/>;
      })}
      {/* Head */}
      <circle cx="28" cy="28" r="14" fill="#FFCC02"/>
      {/* Ears */}
      <circle cx="17" cy="17" r="5" fill="#FFCC02"/>
      <circle cx="39" cy="17" r="5" fill="#FFCC02"/>
      {/* Snout */}
      <ellipse cx="28" cy="33" rx="7" ry="5" fill="#FFB300"/>
      {/* Eyes */}
      <circle cx="23" cy="26" r="3" fill="white"/><circle cx="33" cy="26" r="3" fill="white"/>
      <circle cx="24" cy="26.5" r="1.8" fill="#111"/><circle cx="34" cy="26.5" r="1.8" fill="#111"/>
      {/* Nose */}
      <ellipse cx="28" cy="31" rx="2.5" ry="1.8" fill="#E65100"/>
      {/* Smile */}
      <path d="M24 34 Q28 37 32 34" stroke="#E65100" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

function IconShadowMatch() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Shadow star (dark) */}
      <polygon points="18,42 20.5,34 14,29 22,29 25,21 28,29 36,29 29.5,34 32,42 25,37.5" fill="rgba(0,0,0,0.35)"/>
      {/* Bright star (colourful) */}
      <polygon points="34,36 36,30 30,26 37,26 39.5,19.5 42,26 49,26 43,30 45,36 39.5,32" fill="#FFD93D"/>
      <polygon points="34,36 36,30 30,26 37,26 39.5,19.5 42,26 49,26 43,30 45,36 39.5,32" fill="none" stroke="white" strokeWidth="1.5"/>
      {/* Arrow hint */}
      <path d="M26,28 L32,24" stroke="white" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arr)"/>
      <circle cx="24" cy="30" r="3.5" fill="white" opacity="0.7"/>
    </svg>
  );
}

function IconTraceLetters() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="56" height="56" rx="14" fill="rgba(255,255,255,0.22)"/>
      {/* Dotted letter B guide */}
      <path d="M16 42 L16 14 L30 14 Q38 14 38 22 Q38 28 30 28 L16 28 L30 28 Q40 28 40 35 Q40 42 30 42 Z"
        fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="4" strokeDasharray="4 3" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Colourful trace trail */}
      <path d="M16 42 L16 14 L29 14 Q36 14 36 21 Q36 27 29 27"
        fill="none" stroke="#FF6B6B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
      {/* Pencil */}
      <rect x="37" y="8" width="6" height="20" rx="3" fill="white" transform="rotate(40 37 8)"/>
      <polygon points="44,28 47,35 41,33" fill="#FFD93D"/>
      <rect x="37" y="8" width="6" height="5" rx="2" fill="#FFB3B3" transform="rotate(40 37 8)"/>
      {/* sparkle dots on trail */}
      <circle cx="16" cy="28" r="3" fill="#FFD93D"/>
      <circle cx="22" cy="16" r="2.5" fill="#4ECDC4"/>
    </svg>
  );
}

const GAMES = [
  { id:'alphabet', route:'/alphabet', Icon:IconLetterQuiz,   title:'Letter Quiz',    sub:'A–Z · 26 rounds',        bg:'linear-gradient(135deg,#1565C0,#42A5F5)', shadow:'rgba(21,101,192,0.35)' },
  { id:'numbers',  route:'/numbers',  Icon:IconCountPick,    title:'Count & Pick',   sub:'1–20 · 20 rounds',       bg:'linear-gradient(135deg,#E65100,#FFA726)', shadow:'rgba(230,81,0,0.35)'   },
  { id:'shapes',   route:'/shapes',   Icon:IconShapeQuest,   title:'Shape Quest',    sub:'12 shapes · 24 rounds',  bg:'linear-gradient(135deg,#6A1B9A,#AB47BC)', shadow:'rgba(106,27,154,0.35)' },
  { id:'colors',   route:'/colors',   Icon:IconColorWorld,   title:'Color World',    sub:'10 colors · 30 rounds',  bg:'linear-gradient(135deg,#2E7D32,#66BB6A)', shadow:'rgba(46,125,50,0.35)'  },
  { id:'animals',  route:'/animals',  Icon:IconAnimalKingdom,title:'Animal Kingdom', sub:'20 animals · 40 rounds', bg:'linear-gradient(135deg,#AD1457,#F06292)', shadow:'rgba(173,20,87,0.35)'  },
  { id:'shadow',   route:'/shadow',   Icon:IconShadowMatch,  title:'Shadow Match',   sub:'Drag to shadow',         bg:'linear-gradient(135deg,#37474F,#78909C)', shadow:'rgba(55,71,79,0.35)'   },
  { id:'trace',    route:'/trace',    Icon:IconTraceLetters, title:'Trace Letters',  sub:'A–Z · 26 letters',       bg:'linear-gradient(135deg,#F57F17,#FFCA28)', shadow:'rgba(245,127,23,0.35)' },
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
        <title>Amani&apos;s Learning 🌟</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no" />
      </Head>

      {/* Full-page green background, centres the 480-column on desktop */}
      <div style={{ minHeight:'100vh', background:'#52CC8A', display:'flex', justifyContent:'center' }}>

        {/* App column */}
        <div style={{
          width:'100%', maxWidth:480, minHeight:'100vh',
          background:'linear-gradient(180deg,#5BB8E8 0%,#5BB8E8 28%,#52CC8A 28%,#3A9E6A 100%)',
          fontFamily:'Nunito, sans-serif',
          position:'relative',
          overflowX:'hidden',
        }}>

          {/* ── Clouds (pushed well below header, z=0) ── */}
          <Cloud style={{ top:110, left:'3%',  width:106, height:38, zIndex:0 }} />
          <Cloud style={{ top:90,  right:'5%', width:128, height:46, zIndex:0 }} />
          <Cloud style={{ top:145, left:'32%', width:82,  height:30, zIndex:0 }} />

          {/* ── Header (z=10, solid background so clouds never bleed through) ── */}
          <div style={{
            position:'relative', zIndex:10,
            background:'linear-gradient(180deg,#5BB8E8 0%,#5BB8E8 100%)',
            display:'flex', alignItems:'center', justifyContent:'space-between',
            padding:'18px 18px 12px',
          }}>
            {/* Left: fox + greeting */}
            <div style={{ display:'flex', alignItems:'center', gap:10, minWidth:0 }}>
              <div style={{
                width:48, height:48, flexShrink:0,
                borderRadius:'50%',
                border:'3px solid rgba(255,255,255,0.9)',
                boxShadow:'0 3px 10px rgba(0,0,0,0.18)',
                overflow:'hidden',
                background:'#F57C00',
              }}>
                <FoxSVG />
              </div>
              <div style={{ minWidth:0 }}>
                <div style={{
                  fontSize:13, fontWeight:800,
                  color:'#1B4A6B',
                  whiteSpace:'nowrap',
                }}>
                  Hello, Amani! 👋
                </div>
                <div style={{
                  fontSize:17, fontWeight:900,
                  color:'#0D2E45',
                  lineHeight:1.15, whiteSpace:'nowrap',
                }}>
                  Let&apos;s Learn! 🎉
                </div>
              </div>
            </div>

            {/* Right: star counter */}
            <div style={{
              background:'white', borderRadius:28,
              padding:'8px 16px', fontWeight:900, fontSize:17, color:'#1B3A2A',
              boxShadow:'0 4px 12px rgba(0,0,0,0.14)', flexShrink:0, marginLeft:8,
            }}>
              ⭐ {mounted ? stars : 0}
            </div>
          </div>

          {/* ── App title ── */}
          <div style={{
            position:'relative', zIndex:10,
            textAlign:'center', padding:'10px 0 14px',
            background:'#5BB8E8',
          }}>
            <div style={{
              display:'inline-block',
              background:'white',
              borderRadius:20, padding:'7px 22px',
              fontWeight:900, fontSize:19, color:'#1B3A2A',
              letterSpacing:0.3,
              boxShadow:'0 3px 12px rgba(0,0,0,0.12)',
            }}>
              🌟 Amani&apos;s Learning
            </div>
          </div>

          {/* ── Daily Pack Banner ── */}
          <div style={{ padding:'0 16px 16px', position:'relative', zIndex:10 }}>
            <div style={{
              background:'linear-gradient(135deg,#1B5E20,#2E7D32,#43A047)',
              borderRadius:26, padding:'18px 20px',
              boxShadow:'0 7px 0 rgba(0,60,0,0.28), 0 12px 32px rgba(0,0,0,0.18)',
              position:'relative', overflow:'hidden',
            }}>
              <div style={{ position:'absolute', right:12, top:6,  fontSize:54, opacity:0.12, pointerEvents:'none' }}>🌟</div>
              <div style={{ position:'absolute', right:54, bottom:4, fontSize:36, opacity:0.10, pointerEvents:'none' }}>🎈</div>

              <div style={{ fontSize:11, fontWeight:800, color:'rgba(255,255,255,0.7)', letterSpacing:1.5, textTransform:'uppercase', marginBottom:5 }}>
                ✨ Today&apos;s Adventure — Day {pack.day}
              </div>
              <div style={{ fontWeight:900, fontSize:21, color:'white', marginBottom:10, lineHeight:1.25 }}>
                Play Today&apos;s Pack!
              </div>
              <div style={{ display:'flex', gap:6, flexWrap:'wrap', marginBottom:14 }}>
                {[`Letter ${pack.letters[0]}`, `Number ${pack.number}`, pack.shape, pack.color, pack.animal].map((tag,i) => (
                  <span key={i} style={{
                    background:'rgba(255,255,255,0.18)', borderRadius:20,
                    padding:'4px 11px', fontSize:11, fontWeight:800, color:'white',
                  }}>{tag}</span>
                ))}
              </div>
              <PressButton label="Let's Go! 🚀" onClick={() => router.push('/alphabet')} />
            </div>
          </div>

          {/* ── Section heading ── */}
          <div style={{
            padding:'0 18px 10px', position:'relative', zIndex:10,
            display:'flex', alignItems:'center', justifyContent:'space-between',
          }}>
            <div style={{ fontWeight:900, fontSize:17, color:'white', textShadow:'0 1px 4px rgba(0,0,0,0.25)' }}>All Games</div>
            <div style={{
              background:'rgba(0,0,0,0.18)', borderRadius:20,
              padding:'4px 12px', fontSize:12, fontWeight:800, color:'white',
            }}>
              {mounted ? completed.length : 0}/{GAMES.length} done
            </div>
          </div>

          {/* ── Games grid ── */}
          <div style={{
            display:'grid', gridTemplateColumns:'1fr 1fr',
            gap:12, padding:'0 16px 100px',
            position:'relative', zIndex:10,
          }}>
            {GAMES.map((g, i) => (
              <GameCard key={g.id} game={g} done={mounted && completed.includes(g.id)}
                delay={i * 0.055} onClick={() => router.push(g.route)} />
            ))}
          </div>

          {/* ── Bottom nav ── */}
          <div style={{
            position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)',
            width:'100%', maxWidth:480,
            background:'rgba(255,255,255,0.97)',
            borderTop:'2px solid rgba(0,0,0,0.06)',
            display:'flex', justifyContent:'space-around', alignItems:'center',
            padding:'10px 0 14px', zIndex:200,
          }}>
            {[
              { icon:'🏠', label:'Home',     active:true  },
              { icon:'⭐', label:'Progress', active:false },
              { icon:'❤️', label:'Favourites', active:false },
            ].map(nav => (
              <button key={nav.label} style={{
                background:'none', border:'none', cursor:'pointer',
                display:'flex', flexDirection:'column', alignItems:'center', gap:2,
                opacity: nav.active ? 1 : 0.4,
              }}>
                <span style={{ fontSize:22 }}>{nav.icon}</span>
                <span style={{ fontSize:11, fontWeight:800, color: nav.active ? '#2E7D32' : '#666', fontFamily:'Nunito,sans-serif' }}>
                  {nav.label}
                </span>
              </button>
            ))}
          </div>

        </div>
      </div>
    </>
  );
}

/* ─── Sub-components ─── */

function PressButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      onPointerDown={e => { e.currentTarget.style.transform='translateY(4px)'; e.currentTarget.style.boxShadow='0 1px 0 #B07000'; }}
      onPointerUp={e   => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 5px 0 #C07800'; }}
      onPointerLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 5px 0 #C07800'; }}
      style={{
        background:'#FFD93D', border:'none', borderRadius:30,
        padding:'11px 26px', fontFamily:'Nunito,sans-serif',
        fontWeight:900, fontSize:16, color:'#7A4400',
        cursor:'pointer', boxShadow:'0 5px 0 #C07800', transition:'box-shadow 0.1s, transform 0.1s',
      }}
    >{label}</button>
  );
}

function GameCard({ game, done, delay, onClick }) {
  const { Icon } = game;
  return (
    <div
      onClick={onClick}
      onPointerDown={e => e.currentTarget.style.transform='scale(0.95) translateY(3px)'}
      onPointerUp={e   => e.currentTarget.style.transform=''}
      onPointerLeave={e => e.currentTarget.style.transform=''}
      style={{
        background:game.bg, borderRadius:22, padding:'18px 14px 16px',
        cursor:'pointer', position:'relative', overflow:'hidden',
        boxShadow:`0 6px 0 ${game.shadow}, 0 10px 24px ${game.shadow}`,
        animation:`slideUp 0.5s ${delay}s ease-out both`,
        transition:'transform 0.12s', minHeight:140,
        display:'flex', flexDirection:'column', justifyContent:'flex-end',
      }}
    >
      {done && (
        <div style={{
          position:'absolute', top:9, right:9,
          background:'rgba(255,255,255,0.25)', borderRadius:12,
          padding:'2px 7px', fontSize:11, fontWeight:900, color:'white',
        }}>✅</div>
      )}
      {/* SVG Icon top-left */}
      <div style={{ marginBottom:10, width:56, height:56 }}>
        <Icon />
      </div>
      <div style={{ fontWeight:900, fontSize:15, color:'white', lineHeight:1.2 }}>{game.title}</div>
      <div style={{ fontSize:11, color:'rgba(255,255,255,0.8)', fontWeight:700, marginTop:3 }}>{game.sub}</div>
    </div>
  );
}

function Cloud({ style }) {
  return (
    <div style={{
      position:'absolute',
      background:'rgba(255,255,255,0.85)',
      borderRadius:50,
      ...style,
    }}>
      <div style={{ position:'absolute', background:'rgba(255,255,255,0.85)', borderRadius:'50%', width:'55%', height:'170%', top:'-38%', left:'12%' }} />
      <div style={{ position:'absolute', background:'rgba(255,255,255,0.85)', borderRadius:'50%', width:'40%', height:'140%', top:'-22%', right:'12%' }} />
    </div>
  );
}

function FoxSVG() {
  return (
    <svg
      width="44" height="44"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display:'block', width:44, height:44, flexShrink:0 }}
    >
      <circle cx="50" cy="50" r="48" fill="#F57C00" />
      <polygon points="16,34 30,6 46,32"  fill="#E65100" />
      <polygon points="54,32 70,6 84,34"  fill="#E65100" />
      <polygon points="21,32 30,12 41,30" fill="#FFCC80" />
      <polygon points="59,30 70,12 79,32" fill="#FFCC80" />
      <ellipse cx="50" cy="68" rx="22" ry="16" fill="#FFCC80" />
      <circle cx="36" cy="50" r="8"   fill="white" />
      <circle cx="64" cy="50" r="8"   fill="white" />
      <circle cx="38" cy="51" r="5"   fill="#111"  />
      <circle cx="66" cy="51" r="5"   fill="#111"  />
      <circle cx="39" cy="49" r="2"   fill="white" />
      <circle cx="67" cy="49" r="2"   fill="white" />
      <ellipse cx="50" cy="64" rx="5" ry="3.5" fill="#37474F" />
      <path d="M43 70 Q50 75 57 70" stroke="#37474F" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="64" r="7" fill="#FF8A65" opacity="0.5" />
      <circle cx="70" cy="64" r="7" fill="#FF8A65" opacity="0.5" />
    </svg>
  );
}
