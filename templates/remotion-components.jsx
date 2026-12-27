import React from 'react';
import {AbsoluteFill, Audio, Img, Video, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
const SEG = [
  {start:0.15, dur:8.496, file:'e01.mp3', text:"Bocoran update DDS bulan Desember sudah nongol! Temanya Natal, dan isinya nggak kalah gila. Tapi ingat, ini masih bocoran, belum resmi rilis ya!"},
  {start:9.146, dur:7.92, file:'e02.mp3', text:"Bintang utamanya, Hando CBR seribu RR Fireblade dua ribu delapan belas! Katanya gigi tiga saja sudah tembus seratus delapan puluh kilometer per jam!"},
  {start:17.566, dur:7.824, file:'e03.mp3', text:"Ada juga Yahamax Mio Soul GT dua ribu empat belas, tampilannya bersih dan modern. Cocok buat yang suka matik simpel tapi tetap gaya!"},
  {start:25.89, dur:6.672, file:'e04.mp3', text:"Buat roleplay polisi, ada Isuzi D-Max polisi lengkap dengan sirene dan strobo. Siap-siap patroli keliling Surakarta!"},
  {start:33.062, dur:8.592, file:'e05.mp3', text:"Rumor lainnya, motor limited misterius di Luxury Dealer, diduga Vario Karbu ban cacing velg biru. Belum pernah limited sebelumnya, siap jadi rebutan!"},
  {start:42.154, dur:8.944, file:'e06.mp3', text:"Map-nya juga berubah: alun-alun tema Natal, spawn bersalju, dekorasi pohon Natal, plus spakbor bisa dicopot, ban semi slim, dan velg CNC baru!"},
  {start:51.598, dur:8.944, file:'e07.mp3', text:"Harganya belum diumumkan, jadi siapin RP dari sekarang. Kalau mau jajan gamepass, ke envy rbx dot com atau klik link di bio. Menurut kamu rilis tanggal berapa?"}
];
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'};
const Caption = ({seg, t}) => {
  const words = seg.text.split(' ');
  const active = Math.min(words.length-1, Math.floor((t - seg.start) / seg.dur * words.length));
  const chunkStart = Math.floor(active / 4) * 4;
  const chunk = words.slice(chunkStart, chunkStart + 4);
  const wordStart = seg.start + active * seg.dur / words.length;
  const pop = spring({frame: Math.max(0, (t - wordStart) * 30), fps: 30, config:{damping:11, stiffness:260, mass:0.6}});
  return (
    <div style={{position:'absolute', left:24, right:24, bottom:95, textAlign:'center', fontFamily:'Arial Black, Arial, sans-serif', fontWeight:900, fontSize:40, lineHeight:1.55, zIndex:20}}>
      {chunk.map((w,i)=>{
        const gi = chunkStart + i;
        return (<span key={gi} style={{display:'inline-block', margin:'0 5px', padding:'2px 12px', borderRadius:14,
          background:gi===active?'#ffe600':'rgba(0,0,0,.55)', color:gi===active?'#111':'#fff',
          transform:gi===active?`scale(${0.8+pop*0.45}) rotate(-2deg)`:'scale(1)',
          textShadow:gi===active?'none':'0 3px 0 #000'}}>{w}</span>);
      })}
    </div>
  );
};
const Title = ({children, size=54}) => (
  <div style={{position:'absolute', top:54, left:34, right:34, textAlign:'center', fontFamily:'Arial Black, Arial', fontWeight:900,
    fontSize:size, lineHeight:1.12, color:'#fff', textShadow:'0 5px 0 rgba(0,0,0,.85), 0 0 26px rgba(0,0,0,.6)'}}>{children}</div>
);
const PhotoCard = ({src, x, y, w, label, price, border='#ffe600', rot=0}) => (
  <div style={{position:'absolute', left:x, top:y, width:w, transform:`rotate(${rot}deg)`, background:'#111',
    border:`6px solid ${border}`, borderRadius:24, padding:10, boxShadow:'0 24px 48px rgba(0,0,0,.6)'}}>
    <Img src={staticFile(src)} style={{width:'100%', height:w*0.62, objectFit:'cover', display:'block', borderRadius:14}} />
    <div style={{textAlign:'center', fontFamily:'Arial Black, Arial', fontSize:w<250?22:26, paddingTop:10, color:'#fff', lineHeight:1.15}}>{label}</div>
    {price && <div style={{textAlign:'center', fontFamily:'Arial Black, Arial', fontSize:w<250?23:31, paddingTop:4, color:'#39ff6a'}}>{price}</div>}
  </div>
);
const Rail = ({side, items, local}) => (
  <div style={{position:'absolute', top:262, width:222, ...(side==='left'?{left:28}:{right:28}), display:'flex', flexDirection:'column', gap:18, zIndex:5}}>
    {items.map((it,i)=>{
      const p = spring({frame: Math.max(0, (local - 0.35 - i*0.55)*30), fps:30, config:{damping:13, stiffness:200, mass:0.7}});
      return (
        <div key={i} style={{background:'rgba(5,12,8,.88)', border:`4px solid ${it.c}`, borderRadius:20, padding:'14px 10px',
          textAlign:'center', fontFamily:'Arial Black, Arial', transform:`translateX(${(side==='left'?-1:1)*(1-p)*70}px) scale(${0.8+p*0.2})`,
          opacity:p, boxShadow:'0 16px 32px rgba(0,0,0,.55)'}}>
          <div style={{fontSize:21, color:it.c, letterSpacing:1}}>{it.k}</div>
          <div style={{fontSize:28, color:'#fff', lineHeight:1.15, marginTop:5}}>{it.v}</div>
        </div>
      );
    })}
  </div>
);
const Conclusion = ({side, children, bg='#ffe600', color='#111', size=31}) => (
  <div style={{position:'absolute', top:905, width:330, ...(side==='left'?{left:32}:{right:32}), textAlign:'center',
    background:bg, color, fontFamily:'Arial Black, Arial', fontSize:size, lineHeight:1.2, padding:'16px 14px',
    borderRadius:22, border:'5px solid #000', transform:'rotate(-2deg)', zIndex:5, boxShadow:'0 18px 36px rgba(0,0,0,.55)'}}>{children}</div>
);
const POSES = [
  {src:'pose-point-right.png', side:'left'},
  {src:'pose-fact.png', side:'right'},
  {src:'pose-point-right.png', side:'left'},
  {src:'pose-board.png', side:'right'},
  {src:'pose-shocked.png', side:'left'},
  {src:'pose-present.png', side:'right'},
  {src:'pose-thumb.png', side:'left'},
];
const Presenter = ({idx, local, t}) => {
  const pose = POSES[idx];
  const popIn = spring({frame: Math.max(0, local*30), fps:30, config:{damping:16, stiffness:170, mass:0.8}});
  const slideX = (pose.side === 'left' ? -1 : 1) * (1-popIn) * 130;
  const style = pose.side === 'left' ? {left:2} : {right:2};
  return (<Img src={staticFile(pose.src)} style={{position:'absolute', bottom:202, width:320, ...style,
    transform:`translateX(${slideX}px) translateY(${Math.sin(t*5.2)*7}px) rotate(${Math.sin(t*2.6)*2.2}deg) scale(${0.94+popIn*0.06})`, transformOrigin:'50% 100%',
    filter:'drop-shadow(0 18px 22px rgba(0,0,0,.65))', zIndex:10}} />);
};
export const DdsDec = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  const idx = Math.max(0, SEG.findIndex((s,i)=> t >= s.start && (i===SEG.length-1 || t < SEG[i+1].start)));
  const seg = SEG[idx]; const local = t - seg.start;
  const enter = interpolate(local, [0, 0.45], [0, 1], clamp);
  const exit = idx === SEG.length-1 ? 1 : interpolate(local, [seg.dur+0.08, seg.dur+0.48], [1, 0], clamp);
  const sceneOpacity = Math.min(enter, exit);
  const sceneY = (1-enter)*30 - (1-exit)*22;
  const sceneScale = 0.97 + enter*0.03;
  let scene = null;
  if (idx === 0) {
    scene = (<>
      <Title size={56}>BOCORAN UPDATE DDS<br/><span style={{color:'#ff3b30'}}>DESEMBER: NATAL!</span></Title>
      <Rail side="left" local={local} items={[{k:'TEMA',v:'NATAL',c:'#ff3b30'},{k:'STATUS',v:'BOCORAN',c:'#ffe600'},{k:'RILIS',v:'BELUM RESMI',c:'#00c2ff'}]} />
      <PhotoCard src="natal.jpg" x={322} y={278} w={345} label="ALUN-ALUN NATAL" price="SPAWN BERSALJU" border="#ff3b30" rot={-2} />
      <Conclusion side="right" bg="#ff3b30" color="#fff">ISINYA GILA!</Conclusion>
    </>);
  } else if (idx === 1) {
    scene = (<>
      <Title>CBR1000RR FIREBLADE<br/><span style={{color:'#ff3b30'}}>180 KM/JAM!</span></Title>
      <PhotoCard src="cbr1000.jpg" x={38} y={278} w={360} label="HANDO CBR1000RR 2018" price="GIGI 3 = 180 KM/J" border="#ff3b30" rot={-2} />
      <Rail side="right" local={local} items={[{k:'MESIN',v:'1000cc MOGE',c:'#ff3b30'},{k:'REM',v:'DOUBLE DISC',c:'#ffe600'},{k:'VELG',v:'GOLD',c:'#39ff6a'}]} />
      <Conclusion side="left">BINTANG UTAMANYA!</Conclusion>
    </>);
  } else if (idx === 2) {
    scene = (<>
      <Title>MIO SOUL GT<br/><span style={{color:'#00c2ff'}}>2014</span></Title>
      <Rail side="left" local={local} items={[{k:'MODEL',v:'MIO SOUL GT',c:'#00c2ff'},{k:'TAHUN',v:'2014',c:'#ffe600'},{k:'STYLE',v:'BERSIH MODERN',c:'#39ff6a'}]} />
      <PhotoCard src="miosoul.jpg" x={322} y={278} w={345} label="YAHAMAX MIO SOUL GT" price="MATIK SIMPEL" border="#00c2ff" rot={-2} />
      <Conclusion side="right">SIMPEL TAPI GAYA!</Conclusion>
    </>);
  } else if (idx === 3) {
    scene = (<>
      <Title>D-MAX POLISI<br/><span style={{color:'#00c2ff'}}>SIAP PATROLI!</span></Title>
      <PhotoCard src="dmax.jpg" x={38} y={278} w={360} label="ISUZI D-MAX POLISI" price="SIRENE + STROBO" border="#00c2ff" rot={-2} />
      <Rail side="right" local={local} items={[{k:'ROLEPLAY',v:'POLISI',c:'#00c2ff'},{k:'LAMPU',v:'STROBO',c:'#ff3b30'},{k:'AREA',v:'SURAKARTA',c:'#39ff6a'}]} />
      <Conclusion side="left">SIAP PATROLI!</Conclusion>
    </>);
  } else if (idx === 4) {
    scene = (<>
      <Title>LIMITED MISTERIUS<br/><span style={{color:'#ff4fd8'}}>VARIO KARBU?</span></Title>
      <Rail side="left" local={local} items={[{k:'DEALER',v:'LUXURY',c:'#ff4fd8'},{k:'CIRI',v:'BAN CACING',c:'#ffe600'},{k:'VELG',v:'BIRU',c:'#00c2ff'}]} />
      <PhotoCard src="variokarbu.jpg" x={322} y={278} w={345} label="DIDUGA VARIO KARBU" price="BELUM PERNAH LIMITED" border="#ff4fd8" rot={-2} />
      <Conclusion side="right" bg="#ff4fd8" color="#fff">SIAP JADI REBUTAN!</Conclusion>
    </>);
  } else if (idx === 5) {
    scene = (<>
      <Title>MAP & MODIF<br/><span style={{color:'#39ff6a'}}>BARU JUGA!</span></Title>
      <PhotoCard src="natal.jpg" x={30} y={272} w={215} label="ALUN-ALUN NATAL" price="POHON + SALJU" border="#ff3b30" rot={-3} />
      <PhotoCard src="knalpot.jpg" x={252} y={330} w={215} label="KNALPOT CLD C-2" price="HEADER PELANGI" border="#ffe600" rot={3} />
      <Rail side="right" local={local} items={[{k:'SPAKBOR',v:'BISA DICOPOT',c:'#39ff6a'},{k:'BAN',v:'SEMI SLIM',c:'#00c2ff'},{k:'VELG',v:'CNC BARU',c:'#ff4fd8'}]} />
      <Conclusion side="left">MAPNYA BERUBAH!</Conclusion>
    </>);
  } else {
    scene = (<>
      <Title>SIAPIN RP<br/><span style={{color:'#39ff6a'}}>DARI SEKARANG!</span></Title>
      <Rail side="left" local={local} items={[{k:'HARGA',v:'BELUM DIUMUMKAN',c:'#ffe600'},{k:'JAJAN GP',v:'ENVYRBX.COM',c:'#ff4fd8'},{k:'ATAU',v:'LINK DI BIO',c:'#39ff6a'}]} />
      <PhotoCard src="cbr1000.jpg" x={322} y={278} w={345} label="JAJAN GAMEPASS?" price="ENVYRBX.COM" border="#ff4fd8" rot={-2} />
      <Conclusion side="right" bg="#ff4fd8" color="#fff" size={30}>RILIS TANGGAL BERAPA?</Conclusion>
    </>);
  }
  return (
    <AbsoluteFill style={{background:'#050807', overflow:'hidden'}}>
      <Video src={staticFile('dds-bg.mp4')} muted loop style={{width:'100%', height:'100%', objectFit:'cover'}} />
      <AbsoluteFill style={{background:'rgba(0,10,4,.45)'}} />
      <div style={{position:'absolute', inset:0, opacity:sceneOpacity, transform:`translateY(${sceneY}px) scale(${sceneScale})`, transformOrigin:'50% 42%'}}>{scene}</div>
      <Presenter idx={idx} local={local} t={t} />
      <Caption seg={seg} t={t} />
      {SEG.map((s,i)=>(
        <Sequence key={i} from={Math.round(s.start*30)} durationInFrames={Math.ceil(s.dur*30)+2}>
          <Audio src={staticFile(s.file)} />
        </Sequence>
      ))}
      <Sequence from={Math.round(16.5*30)} durationInFrames={36}><Audio src={staticFile('huh-cat-meme.mp3')} volume={0.2} /></Sequence>
      <Sequence from={Math.round(58*30)} durationInFrames={48}><Audio src={staticFile('cat-laugh-meme-1.mp3')} volume={0.15} /></Sequence>
    </AbsoluteFill>
  );
};
