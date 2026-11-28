/**
 * Star Tunnel – Junior Space Academy: the standalone game at /g/star-tunnel.
 *
 * The game file (star-tunnel-game.html) is the one Andrew supplied, kept exactly as it came. starTunnelPage() adds the
 * page's title and description, the nonce the site's Content-Security-Policy needs for the game's one inline script,
 * and the main menu (Launch / Christmas cards / Community Watch). It adds no advertising, no analytics and no requests
 * to other sites; the picture files are this site's own.
 */

export const STAR_TUNNEL_URL = 'https://www.allmythingsonline.com/g/star-tunnel'
export const STAR_TUNNEL_TITLE = 'Star Tunnel – Junior Space Academy'
export const STAR_TUNNEL_DESCRIPTION =
  'A free space-flying game for kids and grandkids. Fly the spaceship, dodge asteroids, collect gold stars and earn your junior space pilot wings. No sign-up, no ads. Works on computers, iPhones and iPads.'

const STAR_ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%2302030a'/%3E%3Cpath d='M32 8l7.2 16.2 17.6 1.8-13.2 11.8 3.8 17.4L32 46.4 16.6 55.2l3.8-17.4L7.2 26l17.6-1.8z' fill='%23ffd45a'/%3E%3C/svg%3E"

const HEAD = (nonce: string) => `<title>${STAR_TUNNEL_TITLE}</title>
<meta name="description" content="${STAR_TUNNEL_DESCRIPTION}">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#02030a">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<link rel="canonical" href="${STAR_TUNNEL_URL}">
<link rel="icon" href="${STAR_ICON}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="allmythingsonline.com">
<meta property="og:title" content="${STAR_TUNNEL_TITLE}">
<meta property="og:description" content="${STAR_TUNNEL_DESCRIPTION}">
<meta property="og:url" content="${STAR_TUNNEL_URL}">
<meta property="og:image" content="https://www.allmythingsonline.com/g/star-tunnel-og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<style nonce="${nonce}">${menuCss()}</style>`

function menuCss() {
  return `
#menu{position:fixed;inset:0;z-index:100;overflow:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2.4vh,22px);
  padding:max(12px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));
  background:radial-gradient(ellipse at 50% 0%,rgba(40,70,160,.55),transparent 60%),rgba(2,4,14,.985);color:#dff1ff;font-family:system-ui,"Segoe UI",sans-serif;touch-action:pan-y}
#menu[hidden]{display:none}
#menu h1{margin:0;text-align:center;font-size:clamp(30px,min(8vh,11vw),72px);line-height:1;letter-spacing:.08em;text-transform:uppercase;color:#fff;text-shadow:0 0 22px #3aa8ff}
#menu .sub{margin:0;text-align:center;font-size:clamp(14px,3.2vh,26px);font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#ffd45a;text-shadow:0 0 14px #ff9a00}
#menu .tiles{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:clamp(10px,2vw,22px);width:min(1100px,100%)}
#menu .tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:clamp(150px,44vh,360px);padding:clamp(10px,2vh,18px);border:2px solid #4fb0ff66;border-radius:18px;overflow:hidden;
  color:#fff;text-decoration:none;text-align:left;font:inherit;cursor:pointer;background-color:#06101f;background-size:cover;background-position:center;
  box-shadow:0 8px 30px rgba(0,0,0,.55);transition:transform .15s,border-color .15s,box-shadow .15s;-webkit-tap-highlight-color:transparent}
#menu .tile::before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(2,6,20,.92) 8%,rgba(2,6,20,.25) 55%,transparent)}
#menu .tile>*{position:relative}
#menu .tile:hover,#menu .tile:focus-visible{transform:translateY(-3px) scale(1.015);border-color:#ffd45a;box-shadow:0 10px 34px rgba(255,200,60,.35);outline:none}
#menu .tile b{display:block;font-size:clamp(17px,3.6vh,30px);line-height:1.15;text-shadow:0 2px 8px #000}
#menu .tile span{display:block;margin-top:4px;font-size:clamp(12px,2.2vh,17px);line-height:1.3;color:#cfe6ff;text-shadow:0 1px 6px #000}
#menu .launch{border-color:#ffd45a;background-image:url(/g/star-tunnel-hero.webp)}
#menu .launch b{color:#ffd45a;font-size:clamp(22px,5vh,44px)}
#menu .launch .go{display:inline-block;margin-top:10px;padding:8px 22px;border:2px solid #ffd45a;border-radius:999px;color:#ffd45a;font-weight:800;font-size:clamp(14px,2.8vh,22px);animation:menupulse 1.4s infinite;text-shadow:none}
@keyframes menupulse{50%{box-shadow:0 0 20px #ffd45a99}}
#menu .cards{background-image:url(/c/og-new.jpg)}
#menu .watch{background-image:url(/sample-lime.webp)}
#menu .hint{margin:0;text-align:center;font-size:clamp(11px,2.2vh,15px);color:#9fb8d4}
#menu .rotate{display:none;margin:0;padding:8px 14px;border:1px solid #ffd45a88;border-radius:12px;background:#1a2a44;color:#ffe9a8;text-align:center;font-size:15px;max-width:520px}
@media (orientation:portrait){
  #menu{justify-content:flex-start}
  #menu .tiles{grid-template-columns:1fr}
  #menu .tile{min-height:clamp(120px,22vh,220px)}
}
@media (orientation:portrait) and (pointer:coarse){#menu .rotate{display:block}}
#turn{position:fixed;left:50%;bottom:calc(8px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:30;display:none;padding:7px 14px;border-radius:999px;background:#102438ee;border:1px solid #ffd45a88;color:#ffe9a8;font:700 14px system-ui,sans-serif;pointer-events:none;animation:turnfade 9s forwards}
@keyframes turnfade{0%,80%{opacity:1}100%{opacity:0;visibility:hidden}}
@media (orientation:portrait) and (pointer:coarse){#menu[hidden]~#turn{display:block}}
@media (prefers-reduced-motion:reduce){#menu .launch .go,#turn{animation:none}#menu .tile{transition:none}}
`
}

const MENU_HTML = `
<div id="menu" role="dialog" aria-labelledby="menuTitle">
  <h1 id="menuTitle">Star Tunnel</h1>
  <p class="sub">Junior Space Academy</p>
  <p class="rotate">Turn your phone or tablet sideways for the best view.</p>
  <div class="tiles">
    <button type="button" id="menuLaunch" class="tile launch" autofocus>
      <b>Fly the spaceship</b>
      <span>Dodge the rocks, grab the gold stars and become a junior space pilot.</span>
      <span class="go">▶ Launch</span>
    </button>
    <a class="tile cards" href="/c/new">
      <b>Make a Christmas card</b>
      <span>Free. Pick a design, type a name, send it.</span>
    </a>
    <a class="tile watch" href="/">
      <b>Canada Bay Community Watch</b>
      <span>Report and map e-bikes left in the wrong place.</span>
    </a>
  </div>
  <p class="hint">Mouse, finger or arrow keys to steer · Space to boost · Sound starts when you launch</p>
</div>
<div id="turn">Turn your device sideways for the best view</div>`

/**
 * The menu stands in front of the game until Launch. The game starts itself on the first press or key it sees, and
 * that same press is what lets the browser play sound, so Launch is the one thing allowed through to the game while
 * the menu is up. Everything else is stopped before the game sees it.
 */
const MENU_JS = `(()=>{
const menu=document.getElementById('menu'),go=document.getElementById('menuLaunch');
if(!menu||!go)return;
const open=()=>!menu.hidden;
const close=()=>{menu.hidden=true;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();};
const toGame=(e)=>e.target===go||go.contains(e.target);
for(const type of ['pointerdown','pointermove']){
  addEventListener(type,(e)=>{if(open()&&!(type==='pointerdown'&&toGame(e)))e.stopImmediatePropagation();},true);
}
addEventListener('keydown',(e)=>{
  if(!open())return;
  const launching=(e.key===' '||e.key==='Enter')&&document.activeElement===go;
  if(launching){close();return;}
  e.stopImmediatePropagation();
},true);
go.addEventListener('click',close);
go.focus({preventScroll:true});
})();`

/** The game page for one request. `nonce` is the request's CSP nonce (proxy.ts). */
export function starTunnelPage(source: string, nonce: string): string {
  const scripts = source.match(/<script>/g) ?? []
  if (scripts.length !== 1) throw new Error(`Star Tunnel: expected one inline script, found ${scripts.length}`)
  if (
    !/<title>[^<]*<\/title>/.test(source) ||
    !/<meta name="viewport"[^>]*>/.test(source) ||
    (source.match(/<\/body>/g) ?? []).length !== 1
  )
    throw new Error('Star Tunnel: the game file is not shaped as expected')
  return source
    .replace(/<title>[^<]*<\/title>/, () => '')
    .replace(/<meta name="viewport"[^>]*>/, () => HEAD(nonce))
    .replace('<script>', () => `<script nonce="${nonce}">`)
    .replace('</body>', () => `${MENU_HTML}\n<script nonce="${nonce}">${MENU_JS}</script>\n</body>`)
}
