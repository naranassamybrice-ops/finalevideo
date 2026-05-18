import React, { useEffect, useMemo, useState } from 'react';

const VIDEO_ASSETS = {
  jayzPrimary: '/assets/jayz-keynote.mp4',
  jayzAlt: '/assets/jayz-makingof.mp4',
  serenaPrimary: '/assets/serena-keynote.mp4',
  serenaAlt: '/assets/serena-makingof.mp4',
};

const ASSETS = {
  jayz: 'https://i.imgur.com/vuETHhi.jpeg',
  eddie: 'https://i.imgur.com/huxSYRg.jpeg',
  serena: 'https://i.imgur.com/dp5zYxk.jpeg',
  blackstreet: 'https://i.imgur.com/EO5XMX2.jpeg',
  blackstreetDraft: 'https://i.imgur.com/MLEYhxZ.jpeg',
  timberlandCloseup: 'https://i.imgur.com/4kLMEyi.jpeg',
  jayzAlbums: [
    'https://i.imgur.com/wHfcnFr.jpeg',
    'https://i.imgur.com/yNRDUfk.jpeg',
    'https://i.imgur.com/sr8GAEY.jpeg',
    'https://i.imgur.com/g6B1gmH.jpeg',
    'https://i.imgur.com/WUfVUm3.jpeg',
    'https://i.imgur.com/KWqcHx4.png',
  ],
  serenaNike: ['https://i.imgur.com/0xVm0BW.png', 'https://i.imgur.com/DpSHT6l.jpeg'],
};

const ARTWORKS = [
  {
    id: 'jayz', title: 'JAY-Z', fullTitle: 'JAY-Z — Physical Edition', label: 'MUSIC / SPOTIFY', vertical: 'Music', partner: 'Spotify',
    color: '#1DB954', text: '#07140b', image: ASSETS.jayz, subtitle: 'authorship, legacy and cultural power',
    partnerCopy: 'Discover the sound layer behind the artwork.', collectionTitle: 'JAY-Z Discography',
    collection: ASSETS.jayzAlbums.map((image, i) => ({ image, title: ['Album archive', 'Blueprint era', 'Legacy catalog', 'Cultural references', 'Music layer', 'Sound memory'][i] })),
    videoPrimary: VIDEO_ASSETS.jayzPrimary, videoAlt: VIDEO_ASSETS.jayzAlt,
  },
  {
    id: 'eddie', title: 'Eddie Murphy', fullTitle: 'Eddie Murphy — Physical Edition', label: 'MOVIES / NETFLIX', vertical: 'Movies', partner: 'Netflix',
    color: '#E50914', text: '#ffffff', image: ASSETS.eddie, subtitle: 'comedy, cinema and Black entertainment legacy',
    partnerCopy: 'Discover the filmography layer behind the artwork.', collectionTitle: 'Eddie Murphy Filmography',
    collection: [
      { title: 'Beverly Hills Cop', image: 'https://i.imgur.com/hNCMl3b.jpeg' },
      { title: 'Nutty Professor', image: 'https://i.imgur.com/lxZ0YNS.jpeg' },
      { title: 'Coming to America', image: 'https://i.imgur.com/VIeo4St.jpeg' },
      { title: 'Raw', image: 'https://i.imgur.com/Zxtm5UA.jpeg' },
      { title: '48 Hours', image: 'https://i.imgur.com/0siFc0G.jpeg' },
      { title: 'Dolemite', image: 'https://i.imgur.com/ngalR7O.jpeg' },
    ],
  },
  {
    id: 'serena', title: 'Serena Williams', fullTitle: 'Serena Williams — Physical Edition', label: 'SPORT / NIKE', vertical: 'Sport', partner: 'Nike',
    color: '#111111', text: '#ffffff', image: ASSETS.serena, subtitle: 'performance, dominance and legacy',
    partnerCopy: 'Explore performance, style and legacy.', collectionTitle: 'Serena x Nike Legacy',
    collection: [
      { title: 'Nike archive', image: ASSETS.serenaNike[0] },
      { title: 'Performance style', image: ASSETS.serenaNike[1] },
    ],
    videoPrimary: VIDEO_ASSETS.serenaPrimary, videoAlt: VIDEO_ASSETS.serenaAlt,
  },
  {
    id: 'blackstreet', title: 'Blackstreet', fullTitle: 'Blackstreet — Physical Edition', label: 'FASHION / TIMBERLAND', vertical: 'Fashion', partner: 'Timberland',
    color: '#9B5A2E', text: '#ffffff', image: ASSETS.blackstreet, subtitle: 'style, identity and fashion culture',
    partnerCopy: 'Explore style, identity and fashion culture.', collectionTitle: 'Timberland Culture',
    collection: [
      { title: 'Blackstreet artwork', image: ASSETS.blackstreet },
      { title: 'Studio draft', image: ASSETS.blackstreetDraft },
      { title: 'Boot detail', image: ASSETS.timberlandCloseup },
      { title: 'Material culture', image: ASSETS.blackstreet },
    ],
  },
];

const SCENES = [
  { id: 'hero', label: 'A culture operating layer', duration: 3200, artwork: 0 },
  { id: 'universe', label: 'Four cultural worlds', duration: 4600, artwork: 0 },
  { id: 'scan', label: 'Recognition creates the moment', duration: 3600, artwork: 0 },
  { id: 'reveal', label: 'JAY-Z unlocked', duration: 3200, artwork: 0 },
  { id: 'experience', label: 'Cultural access', duration: 4200, artwork: 0 },
  { id: 'video', label: 'JAY-Z making-of', duration: 4200, artwork: 0 },
  { id: 'partner', label: 'Spotify becomes contextual', duration: 4600, artwork: 0 },
  { id: 'reveal', label: 'Eddie Murphy unlocked', duration: 3200, artwork: 1 },
  { id: 'partner', label: 'Netflix filmography layer', duration: 4600, artwork: 1 },
  { id: 'reveal', label: 'Serena unlocked', duration: 3200, artwork: 2 },
  { id: 'video', label: 'Serena making-of', duration: 4200, artwork: 2 },
  { id: 'partner', label: 'Nike performance layer', duration: 4600, artwork: 2 },
  { id: 'reveal', label: 'Blackstreet unlocked', duration: 3200, artwork: 3 },
  { id: 'partner', label: 'Timberland culture layer', duration: 4600, artwork: 3 },
  { id: 'proof', label: 'Measurable cultural engagement', duration: 4200, artwork: 0 },
  { id: 'close', label: 'Scan the artwork. Unlock the culture.', duration: 3600, artwork: 0 },
];

function Image({ src, alt, className = '' }) {
  return <img src={src} alt={alt} className={`img ${className}`} draggable={false} />;
}

function Phone({ children }) {
  return (
    <div className="phoneWrap">
      <div className="phone">
        <div className="speaker" />
        <div className="screen">{children}</div>
      </div>
    </div>
  );
}

function HeroScreen() {
  return (
    <div className="screenPanel heroScreen">
      <div>
        <div className="kicker">PHYSICAL EDITION</div>
        <h1>Culture operating layer.</h1>
        <p>Scan an artwork. Unlock story, video, partner layer, memory and sponsor proof.</p>
      </div>
      <div className="heroSystem"><span>SCAN</span><span>STORY</span><span>VIDEO</span><span>PROOF</span></div>
    </div>
  );
}

function UniverseScreen({ activeIndex }) {
  return (
    <div className="screenPanel universeScreen">
      <div className="kicker">ENTERTAINMENT UNIVERSE</div>
      <h2>Four worlds. One system.</h2>
      <p>Music, movies, sport and fashion become premium interactive cultural objects.</p>
      <div className="universeGrid">
        {ARTWORKS.map((art, index) => (
          <div className={`universeCard ${index === activeIndex ? 'active' : ''}`} key={art.id}>
            <Image src={art.image} alt={art.fullTitle} />
            <div className="fade" />
            <div className="universeCopy">
              <span style={{ color: art.color }}>{art.label}</span><strong>{art.title}</strong><small>{art.subtitle}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScanScreen({ art, phase }) {
  const status = phase < 1 ? 'SCANNING' : phase < 2 ? 'ANALYZING' : 'MATCH FOUND';
  return (
    <div className="scanScreen">
      <Image src={art.image} alt={art.fullTitle} />
      <div className="darken" /><div className="scanBox" /><div className="scanLine" />
      <div className="scanStatus" style={phase === 2 ? { background: art.color, color: art.text } : undefined}>{status}</div>
      <div className="glassCard"><span>{phase === 2 ? art.label : 'CAMERA ACTIVE'}</span><strong>{phase === 2 ? art.fullTitle : 'Hold camera on artwork'}</strong></div>
    </div>
  );
}

function RevealScreen({ art }) {
  return (
    <div className="revealScreen">
      <Image src={art.image} alt={art.fullTitle} />
      <div className="revealFade" />
      <div className="revealText"><span style={{ background: art.color, color: art.text }}>{art.partner} UNLOCKED</span><h2>{art.title}</h2><p>{art.subtitle}</p></div>
    </div>
  );
}

function ExperienceScreen() {
  return (
    <div className="screenPanel experienceScreen">
      <div className="kicker">EXPERIENCE LAYER</div>
      <h2>Not information. Cultural access.</h2>
      <div className="whiteCard"><strong>Why Yann chose this work</strong><p>Context, voice-over, anecdotes, legacy and making-of become part of the physical artwork.</p></div>
      <div className="chipGrid"><span>VOICE-OVER</span><span>ANECDOTES</span><span>MAKING-OF</span><span>MEMORY</span></div>
    </div>
  );
}

function VideoScreen({ art }) {
  return (
    <div className="videoScreen">
      {art.videoPrimary ? <video muted autoPlay playsInline loop poster={art.image} preload="auto"><source src={art.videoPrimary} type="video/mp4" /><source src={art.videoAlt} type="video/mp4" /></video> : <Image src={art.image} alt={`${art.title} visual`} />}
      <div className="revealFade" />
      <div className="videoText"><span>LIVE MAKING-OF</span><strong>{art.title}</strong><p>{art.id === 'serena' ? 'materials / painting / detail' : 'studio process / objects / memory'}</p></div>
    </div>
  );
}

function PartnerScreen({ art }) {
  const isLarge = art.collection.length <= 2;
  return (
    <div className="screenPanel partnerScreen">
      <div className="partnerTop" style={{ background: art.color, color: art.text }}>
        <span>{art.vertical} / {art.partner}</span><h2>Powered by {art.partner}.</h2><p>{art.partnerCopy}</p>
      </div>
      <div className="collectionCard"><strong>{art.collectionTitle}</strong>
        <div className={`collectionGrid ${isLarge ? 'largeGrid' : art.collection.length === 4 ? 'fourGrid' : 'sixGrid'}`}>
          {art.collection.map((item) => <div className="collectionItem" key={`${art.id}-${item.title}`}><Image src={item.image} alt={item.title} /><div className="fade" /><span>{item.title}</span></div>)}
        </div>
      </div>
    </div>
  );
}

function ProofScreen() {
  const metrics = [['Scan rate', '68%'], ['Avg session', '04:18'], ['CRM opt-in', '37%'], ['Sponsor recall', '71%']];
  return <div className="screenPanel proofScreen"><div className="kicker">OPERATOR PROOF</div><h2>Every interaction creates a measurable asset.</h2><div className="metricGrid">{metrics.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div>;
}

function CloseScreen() {
  return <div className="closeScreen"><div className="kicker">PHYSICAL EDITION INTERACTIVE</div><h2>Scan the artwork.<br />Unlock the culture.</h2></div>;
}

function CurrentScreen({ scene, phase }) {
  const art = ARTWORKS[scene.artwork];
  if (scene.id === 'hero') return <HeroScreen />;
  if (scene.id === 'universe') return <UniverseScreen activeIndex={scene.artwork} />;
  if (scene.id === 'scan') return <ScanScreen art={art} phase={phase} />;
  if (scene.id === 'reveal') return <RevealScreen art={art} />;
  if (scene.id === 'experience') return <ExperienceScreen />;
  if (scene.id === 'video') return <VideoScreen art={art} />;
  if (scene.id === 'partner') return <PartnerScreen art={art} />;
  if (scene.id === 'proof') return <ProofScreen />;
  return <CloseScreen />;
}

export default function App() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const scene = SCENES[index];

  useEffect(() => {
    const timer = setTimeout(() => setIndex((value) => (value + 1) % SCENES.length), scene.duration);
    return () => clearTimeout(timer);
  }, [index, scene.duration]);

  useEffect(() => {
    setPhase(0);
    if (scene.id !== 'scan') return undefined;
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [index, scene.id]);

  const progress = useMemo(() => ((index + 1) / SCENES.length) * 100, [index]);

  return (
    <main className="root" data-version="v9-mobile-perfect-ui">
      <style>{css}</style>
      <Phone><CurrentScreen scene={scene} phase={phase} /></Phone>
      <div className="caption" key={scene.label}>{scene.label}</div>
      <div className="dots">{SCENES.map((item, i) => <button key={`${item.id}-${i}`} onClick={() => setIndex(i)} className={i === index ? 'on' : ''} aria-label={item.label} />)}</div>
      <div className="progress"><i style={{ width: `${progress}%` }} /></div>
    </main>
  );
}

const css = `
  :root{--cream:#f6f0e7;--ink:#050505;--muted:#746b62;--brown:#9b5a2e;}
  *{box-sizing:border-box} html,body,#root{margin:0;min-height:100%;background:var(--cream)} body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:var(--ink)}
  .root{min-height:100svh;display:grid;grid-template-rows:1fr auto auto;align-items:center;justify-items:center;gap:12px;overflow:hidden;padding:clamp(10px,2svh,24px) 12px calc(env(safe-area-inset-bottom) + 12px);background:radial-gradient(circle at 18% 0%,rgba(255,255,255,.96),transparent 32%),radial-gradient(circle at 86% 74%,rgba(155,90,46,.16),transparent 28%),#f6f0e7}.phoneWrap{width:min(84vw,360px,calc((100svh - 112px) * 0.4712));aspect-ratio:9/19.1;display:grid;place-items:center}.phone{position:relative;width:100%;height:100%;border-radius:clamp(38px,10vw,58px);background:#050505;padding:clamp(8px,2.2vw,12px);box-shadow:0 34px 90px rgba(5,5,5,.22)}.screen{position:relative;width:100%;height:100%;overflow:hidden;border-radius:calc(clamp(38px,10vw,58px) - 12px);background:#f6f0e7}.speaker{position:absolute;z-index:50;top:clamp(13px,3.4vw,20px);left:50%;width:22%;height:6px;min-width:62px;max-width:88px;transform:translateX(-50%);border-radius:99px;background:#d8d2cb}.img{width:100%;height:100%;object-fit:cover}.screenPanel{height:100%;display:flex;flex-direction:column;background:#f6f0e7;padding:clamp(40px,9.5vw,54px) clamp(15px,4vw,22px) clamp(15px,4vw,22px);animation:enter .44s cubic-bezier(.2,.8,.2,1) both}@keyframes enter{from{opacity:0;transform:translateY(12px) scale(.99)}to{opacity:1;transform:none}}.kicker{color:#9b5a2e;font-size:clamp(7px,2vw,10px);font-weight:950;letter-spacing:.28em;text-transform:uppercase}.screenPanel h1,.screenPanel h2{margin:12px 0 10px;font-size:clamp(29px,8.2vw,43px);line-height:.88;letter-spacing:-.085em;font-weight:1000}.screenPanel p{margin:0;color:var(--muted);font-size:clamp(12px,3.2vw,15px);line-height:1.28}.heroScreen{justify-content:space-between}.heroSystem{display:grid;grid-template-columns:1fr 1fr;gap:9px}.heroSystem span,.chipGrid span{border-radius:99px;background:white;text-align:center;padding:12px 9px;font-size:9px;font-weight:950;letter-spacing:.14em;box-shadow:0 8px 22px rgba(20,16,11,.07)}
  .universeScreen{padding-bottom:14px}.universeScreen h2{font-size:clamp(27px,7.4vw,39px);margin-bottom:7px}.universeScreen p{font-size:clamp(10px,2.85vw,13px);line-height:1.22;max-width:96%}.universeGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:11px;flex:1;min-height:0}.universeCard{position:relative;overflow:hidden;min-height:0;border-radius:19px;background:#111;box-shadow:0 12px 28px rgba(20,16,11,.14)}.universeCard.active{outline:2px solid #050505;outline-offset:2px}.universeCard .img{position:absolute;inset:0}.fade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 32%,rgba(0,0,0,.86) 100%)}.universeCopy{position:absolute;left:9px;right:8px;bottom:9px;color:white}.universeCopy span{display:block;font-size:clamp(5px,1.45vw,7px);font-weight:950;letter-spacing:.16em}.universeCopy strong{display:block;margin-top:4px;font-size:clamp(13px,3.9vw,18px);line-height:.95;letter-spacing:-.055em}.universeCopy small{display:-webkit-box;margin-top:3px;color:rgba(255,255,255,.72);font-size:clamp(8px,2.3vw,10.5px);line-height:1.12;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .scanScreen,.revealScreen,.videoScreen,.closeScreen{position:relative;height:100%;overflow:hidden;background:#050505}.scanScreen>.img,.revealScreen>.img,.videoScreen video,.videoScreen>.img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.darken{position:absolute;inset:0;background:rgba(0,0,0,.28)}.scanBox{position:absolute;left:10%;right:10%;top:17%;bottom:24%;border:2px solid white;border-radius:24px}.scanLine{position:absolute;left:14%;right:14%;top:26%;height:2px;background:#fff;box-shadow:0 0 22px #fff;animation:scan 1.55s linear infinite}@keyframes scan{0%{top:25%}100%{top:68%}}.scanStatus{position:absolute;right:14px;top:48px;border-radius:99px;background:rgba(0,0,0,.7);color:white;padding:8px 10px;font-size:7px;font-weight:950;letter-spacing:.16em}.glassCard{position:absolute;left:14px;right:14px;bottom:16px;border-radius:22px;background:rgba(0,0,0,.72);backdrop-filter:blur(16px);color:white;padding:14px}.glassCard span{display:block;color:rgba(255,255,255,.55);font-size:7px;font-weight:950;letter-spacing:.2em}.glassCard strong{display:block;margin-top:6px;font-size:clamp(14px,4vw,18px);line-height:1.08}.revealFade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 34%,rgba(0,0,0,.86) 100%)}.revealText,.videoText{position:absolute;left:20px;right:20px;bottom:22px;color:white}.revealText span{display:inline-flex;border-radius:99px;padding:8px 10px;font-size:7px;font-weight:950;letter-spacing:.14em}.revealText h2{margin:12px 0 6px;font-size:clamp(42px,12vw,55px);line-height:.84;letter-spacing:-.09em}.revealText p,.videoText p{margin:0;color:rgba(255,255,255,.7);font-size:14px;line-height:1.28}.videoText span{display:block;color:rgba(255,255,255,.55);font-size:8px;font-weight:950;letter-spacing:.22em}.videoText strong{display:block;margin:7px 0 4px;font-size:clamp(36px,10vw,46px);line-height:.9;letter-spacing:-.08em}
  .experienceScreen{gap:11px}.whiteCard{border-radius:22px;background:white;padding:15px;box-shadow:0 10px 28px rgba(20,16,11,.08)}.whiteCard strong{font-size:15px;letter-spacing:-.03em}.whiteCard p{margin-top:7px;font-size:12px;line-height:1.35}.chipGrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.chipGrid span{padding:11px 7px;font-size:7.5px}.partnerScreen{gap:11px}.partnerTop{border-radius:25px;padding:18px;box-shadow:0 12px 30px rgba(20,16,11,.12)}.partnerTop span{display:block;font-size:7px;font-weight:950;letter-spacing:.22em;text-transform:uppercase;opacity:.66}.partnerTop h2{font-size:clamp(27px,7.5vw,35px);margin:9px 0 8px!important;color:inherit}.partnerTop p{color:inherit;opacity:.75;font-size:clamp(11px,3vw,14px);line-height:1.18}.collectionCard{flex:1;min-height:0;border-radius:25px;background:white;padding:14px;box-shadow:0 14px 34px rgba(20,16,11,.11);display:flex;flex-direction:column}.collectionCard>strong{font-size:clamp(18px,5vw,22px);letter-spacing:-.055em;line-height:1}.collectionGrid{display:grid;gap:8px;margin-top:10px;flex:1;min-height:0}.sixGrid{grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr)}.fourGrid{grid-template-columns:repeat(2,1fr);grid-template-rows:repeat(2,1fr)}.largeGrid{grid-template-columns:1fr 1fr;grid-template-rows:1fr}.collectionItem{position:relative;min-height:0;overflow:hidden;border-radius:17px;background:#111}.collectionItem .img{position:absolute;inset:0}.collectionItem span{position:absolute;z-index:2;left:7px;right:7px;bottom:7px;color:white;font-size:clamp(5.5px,1.7vw,8px);font-weight:950;line-height:1.06;letter-spacing:.05em;text-transform:uppercase}.largeGrid .collectionItem span,.fourGrid .collectionItem span{font-size:clamp(7px,2vw,9px)}.metricGrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}.metricGrid div{border-radius:19px;background:white;padding:14px;box-shadow:0 10px 25px rgba(20,16,11,.08)}.metricGrid span{display:block;color:var(--muted);font-size:7px;font-weight:950;letter-spacing:.16em;text-transform:uppercase}.metricGrid strong{display:block;margin-top:6px;font-size:26px;letter-spacing:-.06em}.closeScreen{display:flex;flex-direction:column;justify-content:center;padding:26px;color:white}.closeScreen h2{margin:16px 0 0;font-size:clamp(40px,11vw,54px);line-height:.88;letter-spacing:-.085em}.caption{max-width:min(84vw,360px);border-radius:999px;background:white;padding:12px 18px;text-align:center;font-size:clamp(13px,3.9vw,18px);font-weight:950;letter-spacing:-.02em;box-shadow:0 16px 42px rgba(20,16,11,.12);animation:captionIn .35s ease both}@keyframes captionIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}.dots{display:flex;gap:7px;align-items:center}.dots button{border:0;width:10px;height:7px;border-radius:99px;background:#d5cec6;transition:.25s;padding:0}.dots .on{width:34px;background:#050505}.progress{position:fixed;left:0;right:0;bottom:0;height:3px;background:rgba(5,5,5,.08)}.progress i{display:block;height:100%;background:#9b5a2e;transition:.3s}
  @media(max-height:740px){.root{gap:8px}.phoneWrap{width:min(78vw,330px,calc((100svh - 94px) * 0.4712))}.screenPanel{padding-top:38px}.universeGrid{gap:6px;margin-top:8px}.partnerScreen{gap:8px}.partnerTop{padding:14px;border-radius:22px}.collectionCard{padding:11px;border-radius:22px}.collectionGrid{gap:6px;margin-top:8px}.caption{padding:10px 16px}.dots{gap:6px}}
  @media(min-width:760px){.phoneWrap{width:min(42vw,390px,calc((100svh - 118px) * 0.4712))}.root{gap:14px}.caption{font-size:18px}.phone{border-radius:60px}.screen{border-radius:48px}}
`;
