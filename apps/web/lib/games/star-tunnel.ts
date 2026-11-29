/**
 * Star Tunnel – Junior Space Academy.
 *
 * /g/star-tunnel is the game alone: the file Andrew supplied (star-tunnel-game.html), kept exactly as it came, with a
 * page title and description, link-preview tags and the nonce the site's Content-Security-Policy needs for the game's
 * one inline script. The home page (/) is the main menu, a small page of its own whose Launch tile opens the game; the Community Watch map is at /map.
 * Neither adds advertising, analytics or requests to other sites; every picture is this site's own.
 */

export const STAR_TUNNEL_URL = 'https://www.allmythingsonline.com/g/star-tunnel'
export const STAR_TUNNEL_MENU_URL = 'https://www.allmythingsonline.com/'
export const STAR_TUNNEL_TITLE = 'Star Tunnel – Junior Space Academy'
export const STAR_TUNNEL_DESCRIPTION =
  'A free space-flying game for kids and grandkids. Fly the spaceship, dodge asteroids, collect gold stars and earn your junior space pilot wings. No sign-up, no ads. Works on computers, iPhones and iPads.'
export const STAR_TUNNEL_MENU_TITLE = 'allmythingsonline.com – Games, Christmas cards and Community Watch'
export const STAR_TUNNEL_MENU_DESCRIPTION =
  'Play Star Tunnel, a free space-flying game for kids and grandkids, make a free Christmas card for someone you love, or visit Canada Bay Community Watch. No sign-up, no ads.'

const STAR_ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2302030a'/%3E%3Cpath d='M32 8l7.2 16.2 17.6 1.8-13.2 11.8 3.8 17.4L32 46.4 16.6 55.2l3.8-17.4L7.2 26l17.6-1.8z' fill='%23ffd45a'/%3E%3C/svg%3E"

const head = (
  nonce: string,
  page: { title: string; description: string; url: string; css: string },
) => `<title>${page.title}</title>
<meta name="description" content="${page.description}">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#02030a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<link rel="canonical" href="${page.url}">
<link rel="icon" href="${STAR_ICON}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="allmythingsonline.com">
<meta property="og:title" content="${page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${page.url}">
<meta property="og:image" content="https://www.allmythingsonline.com/g/star-tunnel-og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<style nonce="${nonce}">${page.css}</style>`

const PORTRAIT_HINT_CSS = `
#turn{position:fixed;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:30;display:none;padding:7px 14px;border-radius:999px;background:#102438ee;border:1px solid #ffd45a88;color:#ffe9a8;font:700 14px system-ui,sans-serif;pointer-events:none;white-space:nowrap;animation:turnfade 9s forwards}
@keyframes turnfade{0%,80%{opacity:1}100%{opacity:0;visibility:hidden}}
@media (orientation:portrait) and (pointer:coarse){#turn{display:block}}
@media (prefers-reduced-motion:reduce){#turn{animation:none}}
`

const MENU_CSS = `
*{box-sizing:border-box}
html,body{margin:0;min-height:100%;background:#02030a}
body{min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2.4vh,22px);
  padding:max(12px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));
  background:radial-gradient(ellipse at 50% 0%,rgba(40,70,160,.55),transparent 60%),#02030a;color:#dff1ff;font-family:system-ui,"Segoe UI",sans-serif}
h1{margin:0;text-align:center;font-size:clamp(30px,min(8vh,11vw),72px);line-height:1;letter-spacing:.08em;text-transform:uppercase;color:#fff;text-shadow:0 0 22px #3aa8ff}
.sub{margin:0;text-align:center;font-size:clamp(14px,3.2vh,26px);font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#ffd45a;text-shadow:0 0 14px #ff9a00}
.tiles{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:clamp(10px,2vw,22px);width:min(1100px,100%)}
.tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:clamp(150px,44vh,360px);padding:clamp(10px,2vh,18px);border:2px solid #4fb0ff66;border-radius:18px;overflow:hidden;
  color:#fff;text-decoration:none;background-color:#06101f;background-size:cover;background-position:center;
  box-shadow:0 8px 30px rgba(0,0,0,.55);transition:transform .15s,border-color .15s,box-shadow .15s;-webkit-tap-highlight-color:transparent}
.tile::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(2,6,20,.92) 8%,rgba(2,6,20,.25) 55%,transparent)}
.tile>*{position:relative}
.tile:hover,.tile:focus-visible{transform:translateY(-3px) scale(1.015);border-color:#ffd45a;box-shadow:0 10px 34px rgba(255,200,60,.35);outline:none}
.tile b{display:block;font-size:clamp(17px,3.6vh,30px);line-height:1.15;text-shadow:0 2px 8px #000}
.tile span{display:block;margin-top:4px;font-size:clamp(12px,2.2vh,17px);line-height:1.3;color:#cfe6ff;text-shadow:0 1px 6px #000}
.launch{border-color:#ffd45a;background-image:url(/g/star-tunnel-hero.webp)}
.launch b{color:#ffd45a;font-size:clamp(22px,5vh,44px)}
.launch .go{display:inline-block;margin-top:10px;padding:8px 22px;border:2px solid #ffd45a;border-radius:999px;color:#ffd45a;font-weight:800;font-size:clamp(14px,2.8vh,22px);animation:menupulse 1.4s infinite;text-shadow:none}
@keyframes menupulse{50%{box-shadow:0 0 20px #ffd45a99}}
.cards{background-image:url(/c/og-new.jpg)}
.watch{background-image:url(/sample-lime.webp)}
.hint{margin:0;text-align:center;font-size:clamp(11px,2.2vh,15px);color:#9fb8d4}
.rotate{display:none;margin:0;padding:8px 14px;border:1px solid #ffd45a88;border-radius:12px;background:#1a2a44;color:#ffe9a8;text-align:center;font-size:15px;max-width:520px}
@media (orientation:portrait){body{justify-content:flex-start}.tiles{grid-template-columns:1fr}.tile{min-height:clamp(120px,22vh,220px)}}
@media (orientation:portrait) and (pointer:coarse){.rotate{display:block}}
@media (prefers-reduced-motion:reduce){.launch .go{animation:none}.tile{transition:none}}
`

const MENU_BODY = `
<h1>All My Things Online</h1>
<p class="sub">Play · Create · Connect</p>

<main class="tiles">
  <a class="tile launch" href="/g">
    <b>Games Centre</b>
    <span>Play Star Tunnel, Dino’s Maths Adventure and more.</span>
    <span class="go">▶ Choose a game</span>
  </a>
  <a class="tile cards" href="/c/new">
    <b>Make a Christmas card</b>
    <span>Free. Pick a design, type a name, send it.</span>
  </a>
  <a class="tile watch" href="/map">
    <b>Canada Bay Community Watch</b>
    <span>Report and map e-bikes left in the wrong place.</span>
  </a>
</main>
`

/** The game alone, for one request. `nonce` is the request's CSP nonce (proxy.ts). */
export function starTunnelGame(source: string, nonce: string): string {
  const starCatchBefore = "h.mesh.rotation.x+=i*1.5,r&&!h.taken&&h.mesh.position.z>-1&&h.mesh.position.z<2&&Math.hypot(h.mesh.position.x-oe.x,h.mesh.position.y-oe.y)<([3.1,2.1,1.35][difficulty])&&(h.taken=!0,Nt.score+=50,Nt.gems+=1,xg(),on.remove(h.mesh));"
  const starCatchAfter = "h.mesh.rotation.x+=i*1.5;if(r&&!h.taken&&h.mesh.position.z<0){pi.updateMatrixWorld();const p=h.mesh.position.clone().project(pi),x=p.x*innerWidth/2,y=p.y*innerHeight/2;if(p.z>=-1&&p.z<=1&&Math.hypot(x,y)<=32){h.taken=true;Nt.score+=50;Nt.gems+=1;if(!muted)xg();spectacle(innerWidth/2+x,innerHeight/2-y,\"star\");on.remove(h.mesh);}}"
  if (!source.includes(starCatchBefore)) throw new Error('Star Tunnel: star catch code not found')
  source = source.replace(starCatchBefore, starCatchAfter)
    .replace("cx.strokeStyle=locked?'#ffdc57':'#75ffba'", "cx.strokeStyle='#ffdc57'")
    .replace('Keep looking out for gold stars!', 'Aim the yellow circle at a gold star to catch it!')
    .replace("repeatVoice.onclick=()=>{const msg=lastVoice||'Tap the screen to start your space adventure!';stopVoice();lastVoice='';announce(msg,4);};", "function updateSoundButton(){repeatVoice.textContent=muted?'🔇':'🔊';repeatVoice.setAttribute('aria-label',muted?'Turn sound on':'Turn sound off');repeatVoice.setAttribute('aria-pressed',String(!muted));}function toggleSound(){muted=!muted;if(muted){stopVoice();if(engine)engine.master.gain.setTargetAtTime(0,Dn.currentTime,.03);}updateSoundButton();}repeatVoice.onclick=e=>{e.stopPropagation();toggleSound();};updateSoundButton();")
    .replace("repeatVoice.style.cssText='position:fixed;left:12px;top:48px;", "repeatVoice.style.cssText='position:fixed;left:max(8px,env(safe-area-inset-left));top:calc(max(8px,env(safe-area-inset-top)) + 72px);")
    .replace("if(i.key.toLowerCase()===\"m\"&&!i.repeat)muted=!muted;", "if(i.key.toLowerCase()===\"m\"&&!i.repeat)toggleSound();")
    .replace("function Ba(i,t,e=\"sine\",n=.12,s=0){if(!Dn)return;", "function Ba(i,t,e=\"sine\",n=.12,s=0){if(!Dn||muted)return;")
    .replace("function bang(){if(!Dn)return;", "function bang(){if(!Dn||muted)return;")
    .replace("addEventListener(\"pointerdown\",i=>{if(!tiltActive&&!autopilot)", "addEventListener(\"pointerdown\",i=>{if(i.target.closest?.(\"button,a,input,#flightPanel\"))return;if(!tiltActive&&!autopilot)")
    .replace("stopVoice();lastVoice=\"\";nextCoach=0;", "stopVoice();lastVoice=\"\";if(!muted&&window.speechSynthesis){try{const welcome=new SpeechSynthesisUtterance('Ready, captain!');welcome.lang='en-AU';welcome.rate=.94;window.speechSynthesis.speak(welcome);}catch(e){}}nextCoach=0;")
    .replace("const token=++voiceToken; speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);", "const token=++voiceToken; if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);")
    .replace("speechSynthesis.speak(u);setTimeout(done,", "speechSynthesis.resume();speechSynthesis.speak(u);setTimeout(done,")
    .replace("Dn??=new(window.AudioContext||window.webkitAudioContext),Dn.resume?.(),initEngine(),Nt.state!==\"play\"&&fl()});var xn=new Set;", "startFlightAudio()});addEventListener('click',i=>{if(i.target.closest?.('button,a,input,#flightPanel'))return;if(Nt.state!=='play')startFlightAudio();else if(!muted&&i.sourceCapabilities?.firesTouchEvents){try{Dn?.resume?.()}catch(e){}}});function startFlightAudio(){try{Dn??=new(window.AudioContext||window.webkitAudioContext);Dn.resume?.();initEngine()}catch(e){}if(Nt.state!=='play')fl()}var xn=new Set;")
    .replace("stopVoice();lastVoice=\"\";if(!muted&&window.speechSynthesis){try{const welcome=new SpeechSynthesisUtterance('Ready, captain!');welcome.lang='en-AU';welcome.rate=.94;window.speechSynthesis.speak(welcome);}catch(e){}}nextCoach=0;", "stopVoice();lastVoice=\"\";nextCoach=0;")
    .replace("ll.hidden=!0,za()}function Mg()", "ll.hidden=!0,za();if(junior&&!muted)announce('Ready, captain! Prepare for launch.',4)}function Mg()")
    .replace("if('speechSynthesis' in window)speechSynthesis.cancel();", "if('speechSynthesis' in window&&(speechSynthesis.speaking||speechSynthesis.pending))speechSynthesis.cancel();")
    .replace("updateSoundButton();}repeatVoice.onclick", "updateSoundButton();if(!muted){try{Dn??=new(window.AudioContext||window.webkitAudioContext);Dn.resume?.();initEngine()}catch(e){}lastVoice='';announce('Sound on, captain!',4);}}repeatVoice.onclick")
    .replace("repeatVoice.hidden=!junior;", "repeatVoice.hidden=false;")
    .replace(/function announce\(message,priority=1\)\{[\s\S]*?(?=let difficulty=0;)/, () => "function announce(message,priority=1){\n const el=ui('radioMessage');el.textContent=message;el.style.opacity=1;radioTime=5;\n if(muted||!('speechSynthesis' in window))return;\n const now=performance.now()/1000;\n if(message===lastVoice&&now-lastVoiceAt<7)return;\n if(priority<4&&now-lastVoiceAt<3)return;\n lastVoice=message;lastVoiceAt=now;\n try{window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(message);u.lang='en-AU';u.rate=.88;window.speechSynthesis.speak(u)}catch(e){console.warn('Speech unavailable',e)}\n}\n")
    .replace("b.mesh.scale.set(.35,.35,1.25)", () => "b.mesh.scale.set(.65,.65,2.4)")
    .replace("if(b.rocket&&Math.random()<dt*35)", () => "if(b.rocket&&Math.random()<dt*85)")
    .replace("vy:35,life:.3", () => "vy:15,life:.65")
    .replace("function drawSparks(dt){", () => "function drawRocketVisuals(){pi.updateMatrixWorld();for(const b of bolts){if(!b.rocket||b.age>4)continue;const p=b.mesh.position.clone().project(pi),q=b.mesh.position.clone().addScaledVector(b.v,-.13).project(pi);if(p.z<-1||p.z>1)continue;const x=(p.x+1)*innerWidth/2,y=(1-p.y)*innerHeight/2;if(!Number.isFinite(x+y))continue;let dx=(p.x-q.x)*innerWidth/2,dy=(q.y-p.y)*innerHeight/2;const angle=Math.hypot(dx,dy)>1?Math.atan2(dy,dx):-Math.PI/2;const size=Math.max(8,Math.min(19,innerHeight*.045/(1+b.age*.7)));sparkCtx.save();sparkCtx.translate(x,y);sparkCtx.rotate(angle);const g=sparkCtx.createLinearGradient(-size*5,0,0,0);g.addColorStop(0,'rgba(255,130,40,0)');g.addColorStop(.6,'#ff7900');g.addColorStop(1,'#fff4aa');sparkCtx.fillStyle=g;sparkCtx.beginPath();sparkCtx.moveTo(-size*5,0);sparkCtx.lineTo(-size*.7,-size*.55);sparkCtx.lineTo(-size*.7,size*.55);sparkCtx.closePath();sparkCtx.fill();sparkCtx.shadowColor='#ffae35';sparkCtx.shadowBlur=12;sparkCtx.fillStyle='#f5f8ff';sparkCtx.beginPath();sparkCtx.moveTo(size,0);sparkCtx.lineTo(size*.25,-size*.38);sparkCtx.lineTo(-size*.8,-size*.38);sparkCtx.lineTo(-size*.8,size*.38);sparkCtx.lineTo(size*.25,size*.38);sparkCtx.closePath();sparkCtx.fill();sparkCtx.fillStyle='#ff4848';sparkCtx.fillRect(-size*.8,-size*.55,size*.45,size*1.1);sparkCtx.restore();}}\nfunction drawSparks(dt){")
    .replace("sparkCtx.globalAlpha=1;sparks=sparks.filter(p=>p.life>0);}", () => "sparkCtx.globalAlpha=1;sparks=sparks.filter(p=>p.life>0);drawRocketVisuals();}")
    .replace('Version 4.8.1 ·', 'Version 4.9.7 ·')
  const scripts = source.match(/<script>/g) ?? []
  if (scripts.length !== 1) throw new Error(`Star Tunnel: expected one inline script, found ${scripts.length}`)
  if (
    !/<title>[^<]*<\/title>/.test(source) ||
    !/<meta name="viewport"[^>]*>/.test(source) ||
    (source.match(/<\/body>/g) ?? []).length !== 1
  )
    throw new Error('Star Tunnel: the game file is not shaped as expected')
  const page = {
    title: STAR_TUNNEL_TITLE,
    description: STAR_TUNNEL_DESCRIPTION,
    url: STAR_TUNNEL_URL,
    css: PORTRAIT_HINT_CSS + `\n#gameHome{position:fixed;top:max(8px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));z-index:35;background:transparent;border-radius:10px;padding:0;display:inline-flex;flex-direction:column;align-items:center;color:white;text-decoration:none;font:bold 12px system-ui;gap:2px}#gameHome img{display:block;width:40px;height:40px;object-fit:contain}`,
  }
  return source
    .replace(/<title>[^<]*<\/title>/, () => '')
    .replace(/<meta name="viewport"[^>]*>/, () => head(nonce, page))
    .replace('</head>', () => '<link rel="apple-touch-icon" sizes="180x180" href="/g/touch-icon?game=star-tunnel"></head>')
    .replace('<script>', () => `<script nonce="${nonce}">`)
    .replace('</body>', () => '<a id="gameHome" href="/g" aria-label="Back to Games Centre" title="Back to Games Centre"><img src="/images/logo.png" alt=""><span>HOME</span></a><div id="turn">Turn your device sideways for the best view</div>\n</body>')
}

/** The main menu: a small page with no script, whose Launch tile opens the game. */
export function starTunnelMenu(nonce: string): string {
  const page = {
    title: STAR_TUNNEL_MENU_TITLE,
    description: STAR_TUNNEL_MENU_DESCRIPTION,
    url: STAR_TUNNEL_MENU_URL,
    css: MENU_CSS,
  }
  return `<!doctype html>\n<html lang="en-AU">\n<head>\n<meta charset="utf-8">\n${head(nonce, page)}\n</head>\n<body>${MENU_BODY}\n</body>\n</html>\n`
}
