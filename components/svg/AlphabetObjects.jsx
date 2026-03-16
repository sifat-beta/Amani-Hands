const S = '#6B8CAE'; // shadow fill

export const Apple = ({ shadow: sh }) => (
  <svg viewBox="0 0 120 130" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <rect x="56" y="5" width="8" height="22" rx="4" fill={sh?S:'#5D4037'}/>
    <ellipse cx="74" cy="14" rx="14" ry="8" fill={sh?S:'#43A047'} transform="rotate(-28 74 14)"/>
    <ellipse cx="60" cy="73" rx="47" ry="50" fill={sh?S:'#E53935'}/>
    {!sh&&<ellipse cx="40" cy="51" rx="12" ry="9" fill="rgba(255,255,255,0.38)" transform="rotate(-18 40 51)"/>}
    {!sh&&<ellipse cx="72" cy="88" rx="8" ry="5" fill="rgba(0,0,0,0.08)"/>}
  </svg>
);

export const Ant = ({ shadow: sh }) => {
  const c = sh?S:'#37474F', l = sh?S:'#546E7A';
  return (
    <svg viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <ellipse cx="50" cy="90" rx="18" ry="24" fill={c}/>
      <circle cx="50" cy="62" r="13" fill={c}/>
      <circle cx="50" cy="38" r="15" fill={c}/>
      <path d="M43 25 Q30 12 22 6" stroke={l} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M57 25 Q70 12 78 6" stroke={l} strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <circle cx="22" cy="6" r="4" fill={c}/>
      <circle cx="78" cy="6" r="4" fill={c}/>
      <path d="M40 64 Q22 55 13 48" stroke={l} strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M40 67 Q22 67 13 67" stroke={l} strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M40 70 Q22 80 13 88" stroke={l} strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M60 64 Q78 55 87 48" stroke={l} strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M60 67 Q78 67 87 67" stroke={l} strokeWidth="2" strokeLinecap="round" fill="none"/>
      <path d="M60 70 Q78 80 87 88" stroke={l} strokeWidth="2" strokeLinecap="round" fill="none"/>
      {!sh&&<><circle cx="44" cy="36" r="3.5" fill="white"/><circle cx="56" cy="36" r="3.5" fill="white"/><circle cx="45" cy="37" r="1.8" fill="#222"/><circle cx="57" cy="37" r="1.8" fill="#222"/></>}
    </svg>
  );
};

export const Axe = ({ shadow: sh }) => (
  <svg viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <rect x="44" y="42" width="14" height="78" rx="7" fill={sh?S:'#6D4C41'}/>
    <path d="M57 18 L92 32 L82 78 L57 78 Z" fill={sh?S:'#90A4AE'}/>
    {!sh&&<path d="M82 34 L90 30 L82 74 L78 72 Z" fill="rgba(255,255,255,0.28)"/>}
  </svg>
);

export const Ball = ({ shadow: sh }) => (
  <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <circle cx="60" cy="60" r="54" fill={sh?S:'#1565C0'}/>
    {!sh&&<><path d="M18 42 Q60 56 102 42" stroke="white" strokeWidth="3" fill="none" opacity="0.45"/><path d="M14 66 Q60 76 106 66" stroke="white" strokeWidth="3" fill="none" opacity="0.45"/><ellipse cx="38" cy="38" rx="12" ry="8" fill="rgba(255,255,255,0.3)" transform="rotate(-20 38 38)"/></>}
  </svg>
);

export const Balloon = ({ shadow: sh }) => (
  <svg viewBox="0 0 100 135" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <ellipse cx="50" cy="53" rx="44" ry="50" fill={sh?S:'#E91E63'}/>
    {!sh&&<ellipse cx="33" cy="33" rx="12" ry="9" fill="rgba(255,255,255,0.38)" transform="rotate(-22 33 33)"/>}
    <ellipse cx="50" cy="105" rx="6" ry="4.5" fill={sh?S:'#C2185B'}/>
    <path d="M50 103 Q47 112 51 123 Q54 112 50 103" stroke={sh?S:'#C2185B'} strokeWidth="2.5" fill="none"/>
  </svg>
);

export const Bear = ({ shadow: sh }) => (
  <svg viewBox="0 0 120 115" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <circle cx="25" cy="26" r="19" fill={sh?S:'#795548'}/>
    <circle cx="95" cy="26" r="19" fill={sh?S:'#795548'}/>
    {!sh&&<><circle cx="25" cy="26" r="11" fill="#A1887F"/><circle cx="95" cy="26" r="11" fill="#A1887F"/></>}
    <circle cx="60" cy="66" r="50" fill={sh?S:'#795548'}/>
    <ellipse cx="60" cy="82" rx="22" ry="16" fill={sh?S:'#A1887F'}/>
    {!sh&&<><circle cx="42" cy="58" r="7.5" fill="white"/><circle cx="78" cy="58" r="7.5" fill="white"/><circle cx="44" cy="59" r="4.5" fill="#111"/><circle cx="80" cy="59" r="4.5" fill="#111"/><circle cx="45" cy="57" r="1.8" fill="white"/><circle cx="81" cy="57" r="1.8" fill="white"/><ellipse cx="60" cy="78" rx="9" ry="6" fill="#37474F"/></>}
  </svg>
);

export const Cat = ({ shadow: sh }) => (
  <svg viewBox="0 0 120 118" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <polygon points="16,44 32,8 52,40" fill={sh?S:'#F57C00'}/>
    <polygon points="104,44 88,8 68,40" fill={sh?S:'#F57C00'}/>
    {!sh&&<><polygon points="22,40 33,16 48,38" fill="#FFB300"/><polygon points="98,40 87,16 72,38" fill="#FFB300"/></>}
    <circle cx="60" cy="66" r="52" fill={sh?S:'#F57C00'}/>
    {!sh&&<><ellipse cx="42" cy="59" rx="9" ry="11" fill="#4CAF50"/><ellipse cx="78" cy="59" rx="9" ry="11" fill="#4CAF50"/><ellipse cx="42" cy="59" rx="4" ry="9" fill="#111"/><ellipse cx="78" cy="59" rx="4" ry="9" fill="#111"/><circle cx="40" cy="54" r="2.5" fill="white"/><circle cx="76" cy="54" r="2.5" fill="white"/><polygon points="60,72 55,79 65,79" fill="#E91E63"/><line x1="18" y1="73" x2="50" y2="76" stroke="white" strokeWidth="1.5"/><line x1="18" y1="80" x2="50" y2="78" stroke="white" strokeWidth="1.5"/><line x1="102" y1="73" x2="70" y2="76" stroke="white" strokeWidth="1.5"/><line x1="102" y1="80" x2="70" y2="78" stroke="white" strokeWidth="1.5"/></>}
  </svg>
);

export const Car = ({ shadow: sh }) => (
  <svg viewBox="0 0 150 108" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <rect x="8" y="48" width="134" height="42" rx="8" fill={sh?S:'#E53935'}/>
    <path d="M32 48 L48 16 L102 16 L118 48 Z" fill={sh?S:'#E53935'}/>
    {!sh&&<><rect x="50" y="18" width="50" height="26" rx="5" fill="#B3E5FC" opacity="0.85"/><rect x="8" y="62" width="134" height="7" rx="3.5" fill="rgba(255,255,255,0.2)"/></>}
    <circle cx="40" cy="90" r="16" fill={sh?S:'#37474F'}/>
    <circle cx="110" cy="90" r="16" fill={sh?S:'#37474F'}/>
    {!sh&&<><circle cx="40" cy="90" r="8" fill="#90A4AE"/><circle cx="110" cy="90" r="8" fill="#90A4AE"/></>}
  </svg>
);

export const Cup = ({ shadow: sh }) => (
  <svg viewBox="0 0 120 128" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <path d="M22 30 L32 112 L88 112 L98 30 Z" fill={sh?S:'#7B1FA2'}/>
    <rect x="18" y="24" width="84" height="13" rx="6.5" fill={sh?S:'#7B1FA2'}/>
    <path d="M98 50 Q128 65 98 80" stroke={sh?S:'#7B1FA2'} strokeWidth="13" fill="none" strokeLinecap="round"/>
    {!sh&&<path d="M33 50 L38 106" stroke="rgba(255,255,255,0.22)" strokeWidth="6" strokeLinecap="round"/>}
  </svg>
);

export const Dog = ({ shadow: sh }) => (
  <svg viewBox="0 0 130 118" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <ellipse cx="22" cy="52" rx="19" ry="32" fill={sh?S:'#8D6E63'} transform="rotate(14 22 52)"/>
    <ellipse cx="108" cy="52" rx="19" ry="32" fill={sh?S:'#8D6E63'} transform="rotate(-14 108 52)"/>
    <circle cx="65" cy="62" r="52" fill={sh?S:'#8D6E63'}/>
    <ellipse cx="65" cy="78" rx="26" ry="18" fill={sh?S:'#BCAAA4'}/>
    {!sh&&<><circle cx="46" cy="55" r="8.5" fill="white"/><circle cx="84" cy="55" r="8.5" fill="white"/><circle cx="48" cy="56" r="5" fill="#111"/><circle cx="86" cy="56" r="5" fill="#111"/><circle cx="50" cy="54" r="2.2" fill="white"/><circle cx="88" cy="54" r="2.2" fill="white"/><ellipse cx="65" cy="74" rx="10" ry="7" fill="#37474F"/></>}
  </svg>
);

export const Duck = ({ shadow: sh }) => (
  <svg viewBox="0 0 148 118" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <ellipse cx="64" cy="80" rx="56" ry="38" fill={sh?S:'#FFD600'}/>
    <circle cx="108" cy="42" r="28" fill={sh?S:'#FFD600'}/>
    <path d="M120 42 L148 37 L146 49 Z" fill={sh?S:'#FF8F00'}/>
    {!sh&&<><circle cx="116" cy="35" r="7" fill="white"/><circle cx="118" cy="36" r="4" fill="#111"/><circle cx="119" cy="34" r="1.8" fill="white"/><ellipse cx="52" cy="76" rx="32" ry="19" fill="rgba(255,200,0,0.4)" transform="rotate(-10 52 76)"/></>}
  </svg>
);

export const Drum = ({ shadow: sh }) => (
  <svg viewBox="0 0 120 118" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <rect x="8" y="46" width="104" height="32" fill={sh?S:'#D32F2F'}/>
    <ellipse cx="60" cy="78" rx="52" ry="30" fill={sh?S:'#D32F2F'}/>
    <ellipse cx="60" cy="46" rx="52" ry="16" fill={sh?S:' #FAFAFA'}/>
    {!sh&&<><line x1="28" y1="47" x2="92" y2="77" stroke="#D32F2F" strokeWidth="3" opacity="0.25"/><line x1="92" y1="47" x2="28" y2="77" stroke="#D32F2F" strokeWidth="3" opacity="0.25"/></>}
    <rect x="34" y="16" width="9" height="36" rx="4.5" fill={sh?S:'#6D4C41'} transform="rotate(-22 34 16)"/>
    <rect x="77" y="16" width="9" height="36" rx="4.5" fill={sh?S:'#6D4C41'} transform="rotate(22 77 16)"/>
  </svg>
);

export const Egg = ({ shadow: sh }) => (
  <svg viewBox="0 0 110 132" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <path d="M55 7 C18 7 7 46 7 73 C7 102 28 125 55 125 C82 125 103 102 103 73 C103 46 92 7 55 7 Z" fill={sh?S:'#FFF9C4'} stroke={sh?'none':'#F9A825'} strokeWidth="3"/>
    {!sh&&<><ellipse cx="38" cy="49" rx="13" ry="18" fill="rgba(255,255,255,0.5)" transform="rotate(-22 38 49)"/><path d="M28 87 Q55 98 82 87" stroke="#F9A825" strokeWidth="3" fill="none" opacity="0.45"/></>}
  </svg>
);

export const Elephant = ({ shadow: sh }) => (
  <svg viewBox="0 0 148 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <ellipse cx="23" cy="52" rx="23" ry="34" fill={sh?S:'#B0BEC5'}/>
    <ellipse cx="83" cy="75" rx="56" ry="42" fill={sh?S:'#90A4AE'}/>
    <circle cx="42" cy="55" r="36" fill={sh?S:'#90A4AE'}/>
    <path d="M22 73 Q8 88 14 108 Q17 115 24 111 Q30 107 24 97 Q18 86 32 76" fill={sh?S:'#90A4AE'}/>
    {!sh&&<><path d="M26 79 Q12 84 8 93" stroke="ivory" strokeWidth="5" strokeLinecap="round" fill="none"/><circle cx="32" cy="46" r="7.5" fill="white"/><circle cx="34" cy="47" r="4.5" fill="#111"/><circle cx="35" cy="45" r="2" fill="white"/></>}
  </svg>
);

export const Eye = ({ shadow: sh }) => (
  <svg viewBox="0 0 144 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <path d="M8 50 Q72 -12 136 50 Q72 112 8 50 Z" fill={sh?S:'#FFFDE7'} stroke={sh?'none':'#FFA000'} strokeWidth="4"/>
    <circle cx="72" cy="50" r="29" fill={sh?S:'#4CAF50'}/>
    {!sh&&<><circle cx="72" cy="50" r="17" fill="#111"/><circle cx="80" cy="41" r="7" fill="rgba(255,255,255,0.7)"/><path d="M28 30 L26 13" stroke="#5D4037" strokeWidth="3" strokeLinecap="round"/><path d="M53 17 L55 3" stroke="#5D4037" strokeWidth="3" strokeLinecap="round"/><path d="M83 15 L87 2" stroke="#5D4037" strokeWidth="3" strokeLinecap="round"/><path d="M108 26 L115 13" stroke="#5D4037" strokeWidth="3" strokeLinecap="round"/></>}
  </svg>
);

export const Fish = ({ shadow: sh }) => (
  <svg viewBox="0 0 155 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <path d="M118 50 L152 20 L152 80 Z" fill={sh?S:'#0288D1'}/>
    <ellipse cx="68" cy="50" rx="68" ry="40" fill={sh?S:'#0288D1'}/>
    {!sh&&<><ellipse cx="68" cy="50" rx="48" ry="28" fill="#4FC3F7" opacity="0.38"/><path d="M38 37 Q50 29 62 37" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none"/><path d="M62 37 Q74 29 86 37" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none"/><path d="M86 37 Q98 29 110 37" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none"/><circle cx="24" cy="44" r="9.5" fill="white"/><circle cx="26" cy="45" r="6" fill="#111"/><circle cx="28" cy="43" r="2.5" fill="white"/><path d="M58 10 Q82 30 82 50" fill="#4FC3F7" opacity="0.65"/></>}
  </svg>
);

export const Flower = ({ shadow: sh }) => {
  const petals = [0,45,90,135,180,225,270,315];
  const c = sh?S:'#E91E63';
  return (
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
      <path d="M60 82 Q56 104 60 128" stroke={sh?S:'#43A047'} strokeWidth="7" strokeLinecap="round" fill="none"/>
      <path d="M60 102 Q40 92 37 80 Q52 82 60 102" fill={sh?S:'#43A047'}/>
      {petals.map((a,i)=>{
        const rad=a*Math.PI/180, px=60+Math.sin(rad)*28, py=45-Math.cos(rad)*28;
        return <ellipse key={i} cx={px} cy={py} rx="13" ry="19" fill={c} transform={`rotate(${a} ${px} ${py})`}/>;
      })}
      <circle cx="60" cy="45" r="19" fill={sh?S:'#FFD600'}/>
      {!sh&&<><circle cx="54" cy="40" r="3.5" fill="rgba(255,255,255,0.5)"/><circle cx="66" cy="40" r="3.5" fill="rgba(255,255,255,0.5)"/><circle cx="60" cy="52" r="3.5" fill="rgba(255,255,255,0.5)"/></>}
    </svg>
  );
};

export const Frog = ({ shadow: sh }) => (
  <svg viewBox="0 0 148 122" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'100%',display:'block'}}>
    <circle cx="30" cy="26" r="22" fill={sh?S:'#43A047'}/>
    <circle cx="118" cy="26" r="22" fill={sh?S:'#43A047'}/>
    <ellipse cx="74" cy="80" rx="64" ry="44" fill={sh?S:'#43A047'}/>
    <ellipse cx="74" cy="86" rx="44" ry="30" fill={sh?S:'#66BB6A'} opacity={sh?0:0.7}/>
    {!sh&&<><circle cx="30" cy="23" r="13" fill="white"/><circle cx="118" cy="23" r="13" fill="white"/><circle cx="33" cy="24" r="8" fill="#111"/><circle cx="121" cy="24" r="8" fill="#111"/><circle cx="35" cy="21" r="3.5" fill="white"/><circle cx="123" cy="21" r="3.5" fill="white"/><path d="M48 100 Q74 115 100 100" stroke="#1B5E20" strokeWidth="3" fill="none" strokeLinecap="round"/></>}
    <path d="M10 94 Q6 82 20 76" stroke={sh?S:'#43A047'} strokeWidth="14" strokeLinecap="round" fill="none"/>
    <path d="M138 94 Q142 82 128 76" stroke={sh?S:'#43A047'} strokeWidth="14" strokeLinecap="round" fill="none"/>
  </svg>
);
