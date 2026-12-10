// 다이스 서바이버 웹 체험판 만들기 (WEB_DEMO_V1)
// 사용: node tools/build-demo.mjs <dice-survivor-app 저장소의 game 폴더>
//   예) node tools/build-demo.mjs ../dice-survivor-app/game
// 게임 파일 13개(game.html=한국어 + 12개 언어)를 dice-survivor/demo/ 로 복사하면서
//  - 서버(랭킹·협동·우편·플레이 기록·공지)로 나가는 연결을 막고
//  - 광고 창 없이 바로 보상
//  - 개발자 모드 못 켜게
//  - 한국어 파일 이름을 ko.html 로 (index.html 은 가벼운 첫 화면)
//  - 체험 시간이 끝나면 '앱에서 이어서 하기' 화면 (demo.js)
import fs from 'node:fs'; import path from 'node:path';
const src = process.argv[2];
if (!src) { console.error('game 폴더 경로를 넣어 주세요'); process.exit(1); }
const out = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../dice-survivor/demo');
fs.mkdirSync(out, { recursive: true });
const LANGS = ['game', 'en', 'ja', 'zh-TW', 'es', 'pt', 'de', 'fr', 'it', 'id', 'th', 'vi', 'tr'];
const HEAD = '<script>/*WEB_DEMO_V1*/window.__DEMO=1;(function(){var bad=function(u){u=String(u&&u.url||u||"");return /workers\\.dev|notice\\.json/.test(u);};var f=window.fetch;window.fetch=function(u,o){if(bad(u))return Promise.reject(new Error("demo offline"));return f.apply(this,arguments);};var W=window.WebSocket;window.WebSocket=function(u){if(bad(u))throw new Error("demo offline");return new W(u);};})();</script>';
const rep = (s, a, b, name) => { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${name}: ${n}곳 (1곳이어야 함)`); return s.replace(a, b); };
for (const l of LANGS) {
  const from = path.join(src, l + '.html'), to = path.join(out, (l === 'game' ? 'ko' : l) + '.html');
  let s = fs.readFileSync(from, 'utf8');
  s = rep(s, '<head>', '<head>' + HEAD, 'head');
  s = rep(s, "ko:'./'", "ko:'ko.html'", 'lang');
  s = rep(s, 'window.__APP_NODEV = window.__IOS_APP ||', 'window.__APP_NODEV = !!window.__DEMO || window.__IOS_APP ||', 'nodev');
  s = rep(s, 'function adOverlay(title, sec, reward, done, onSkip) {', 'function adOverlay(title, sec, reward, done, onSkip) { if (window.__DEMO) { try { done && done(); } catch (e) { console.error(e); } return; }', 'ads');
  s = rep(s, '\n})();\n\n</script>\n<script>/*FRESH_DEV_V138', '\nwindow.__DEMOH = { st: () => state, G: () => G, pz: v => { paused = v; }, ac: () => (typeof actx !== "undefined" ? actx : null) };\n})();\n\n</script>\n<script>/*FRESH_DEV_V138', 'hook');
  s = s.replace(/<\/body>\s*<\/html>\s*$/i, '<script src="demo.js"></script></body>\n</html>\n');
  if (!s.includes('demo.js')) throw new Error('demo.js 못 넣음');
  fs.writeFileSync(to, s);
  console.log(path.basename(to), (s.length / 1e6).toFixed(1) + 'MB');
}
