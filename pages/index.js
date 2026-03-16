import { useRouter } from 'next/router';
import { useGame } from '../context/GameContext';
import { DAILY_PACKS } from '../lib/gameData';
import Head from 'next/head';

const GAMES = [
  { id:'alphabet', route:'/alphabet', emoji:'🔤', title:'Letter Quiz',    sub:'A–Z · 26 rounds',        bg:'linear-gradient(135deg,#1565C0,#42A5F5)', shadow:'rgba(21,101,192,0.35)' },
  { id:'numbers',  route:'/numbers',  emoji:'🔢', title:'Count & Pick',   sub:'1–20 · 20 rounds',       bg:'linear-gradient(135deg,#E65100,#FFA726)', shadow:'rgba(230,81,0,0.35)'   },
  { id:'shapes',   route:'/shapes',   emoji:'🔷', title:'Shape Quest',    sub:'12 shapes · 24 rounds',  bg:'linear-gradient(135deg,#6A1B9A,#AB47BC)', shadow:'rgba(106,27,154,0.35)' },
  { id:'colors',   route:'/colors',   emoji:'🎨', title:'Color World',    sub:'10 colors · 30 rounds',  bg:'linear-gradient(135deg,#2E7D32,#66BB6A)', shadow:'rgba(46,125,50,0.35)'  },
  { id:'animals',  route:'/animals',  emoji:'🐾', title:'Animal Kingdom', sub:'20 animals · 40 rounds', bg:'linear-gradient(135deg,#AD1457,#F06292)', shadow:'rgba(173,20,87,0.35)'  },
  { id:'shadow',   route:'/shadow',   emoji:'🌑', title:'Shadow Match',   sub:'Drag to shadow',         bg:'linear-gradient(135deg,#37474F,#78909C)', shadow:'rgba(55,71,79,0.35)'   },
  { id:'trace',    route:'/trace',    emoji:'✏️', title:'Trace Letters',  sub:'A–Z · 26 letters',       bg:'linear-gradient(135deg,#F57F17,#FFCA28)', shadow:'rgba(245,127,23,0.35)' },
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
        transition:'transform 0.12s', minHeight:126,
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
      <div style={{ fontSize:36, marginBottom:5, lineHeight:1 }}>{game.emoji}</div>
      <div style={{ fontWeight:900, fontSize:14, color:'white', lineHeight:1.2 }}>{game.title}</div>
      <div style={{ fontSize:11, color:'rgba(255,255,255,0.75)', fontWeight:700, marginTop:2 }}>{game.sub}</div>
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
