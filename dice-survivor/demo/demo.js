/* WEB_DEMO_V1 다이스 서바이버 웹 체험판: 사냥 시간 3분이 지나면 '앱에서 이어서 하기' 화면 */
(function () {
  var LIMIT = 180; // 체험 시간(초, 사냥터에서 실제로 흐른 게임 시간)
  var KEY = 'dsDemo.used';
  var PLAY = 'https://play.google.com/store/apps/details?id=com.habitmonster.dicesurvivor';
  var IOS = 'https://apps.apple.com/app/id6837166445';
  var L = {
    ko: ['체험판은 여기까지예요!', '앱에서는 캐릭터 25명, 무기 5단계 진화, 무한의 탑, 친구와 협동까지 이어서 즐길 수 있어요. 무료예요!', 'Google Play에서 받기', 'App Store에서 받기', '처음부터 다시 해 보기', '체험판', '남음'],
    en: ['That\'s the end of the demo!', 'In the app you get 25 heroes, 5-stage weapon evolutions, the Endless Tower and co-op with friends. It\'s free!', 'Get it on Google Play', 'Download on the App Store', 'Play the demo again', 'Demo', 'left'],
    ja: ['体験版はここまでです！', 'アプリではキャラクター25人、武器の5段階進化、無限の塔、フレンドとの協力プレイまで楽しめます。無料です！', 'Google Playで入手', 'App Storeで入手', '最初からもう一度', '体験版', '残り'],
    'zh-Hant': ['試玩版到此結束！', '在 App 中還有 25 位角色、武器 5 階段進化、無限之塔，以及和朋友協力遊玩。完全免費！', '在 Google Play 下載', '在 App Store 下載', '從頭再玩一次', '試玩版', '剩餘'],
    es: ['¡Aquí termina la demo!', 'En la app tienes 25 héroes, evoluciones de armas en 5 etapas, la Torre Infinita y cooperativo con amigos. ¡Es gratis!', 'Disponible en Google Play', 'Descargar en App Store', 'Jugar la demo otra vez', 'Demo', 'restante'],
    pt: ['A demo termina aqui!', 'No app você tem 25 heróis, evolução de armas em 5 estágios, a Torre Infinita e cooperativo com amigos. É grátis!', 'Disponível no Google Play', 'Baixar na App Store', 'Jogar a demo de novo', 'Demo', 'restante'],
    de: ['Hier endet die Demo!', 'In der App warten 25 Helden, Waffen-Evolutionen in 5 Stufen, ein endloser Turm und Koop mit Freunden. Kostenlos!', 'Jetzt bei Google Play', 'Laden im App Store', 'Demo neu starten', 'Demo', 'übrig'],
    fr: ['La démo s\'arrête ici !', 'Dans l\'appli : 25 héros, des évolutions d\'armes en 5 étapes, la Tour infinie et le mode coop entre amis. C\'est gratuit !', 'Disponible sur Google Play', 'Télécharger dans l\'App Store', 'Rejouer la démo', 'Démo', 'restant'],
    it: ['La demo finisce qui!', 'Nell\'app trovi 25 eroi, evoluzioni delle armi in 5 fasi, la Torre infinita e la cooperativa con gli amici. È gratis!', 'Disponibile su Google Play', 'Scarica dall\'App Store', 'Rigioca la demo', 'Demo', 'rimasti'],
    id: ['Demo berakhir di sini!', 'Di aplikasi ada 25 pahlawan, evolusi senjata 5 tahap, Menara Tanpa Batas, dan mode co-op bersama teman. Gratis!', 'Dapatkan di Google Play', 'Unduh di App Store', 'Main demo lagi', 'Demo', 'tersisa'],
    th: ['เดโมจบเพียงเท่านี้!', 'ในแอปมีฮีโร่ 25 ตัว อาวุธวิวัฒนาการ 5 ขั้น หอคอยไร้ที่สิ้นสุด และโหมดเล่นร่วมกับเพื่อน เล่นฟรี!', 'ดาวน์โหลดจาก Google Play', 'ดาวน์โหลดจาก App Store', 'เล่นเดโมใหม่อีกครั้ง', 'เดโม', 'เหลือ'],
    vi: ['Bản dùng thử kết thúc tại đây!', 'Trong ứng dụng có 25 nhân vật, vũ khí tiến hóa 5 cấp, Tháp Vô Tận và chơi co-op với bạn bè. Miễn phí!', 'Tải trên Google Play', 'Tải về trên App Store', 'Chơi lại bản dùng thử', 'Dùng thử', 'còn lại'],
    tr: ['Demo burada bitiyor!', 'Uygulamada 25 kahraman, 5 aşamalı silah evrimi, Sonsuz Kule ve arkadaşlarla co-op seni bekliyor. Ücretsiz!', 'Google Play\'den alın', 'App Store\'dan indirin', 'Demoyu baştan oyna', 'Demo', 'kaldı']
  };
  var lang = document.documentElement.lang || 'ko';
  var T = L[lang] || L[lang.split('-')[0]] || L.en;
  var used = 0; try { used = +localStorage.getItem(KEY) || 0; } catch (e) {}
  var lastG = null, lastT = 0, shown = false, saveAt = 0;

  var css = document.createElement('style');
  css.textContent =
    '#adBan,#townDaily .dcp{display:none!important}' +
    '#dsDemoPill{position:fixed;left:50%;bottom:calc(6px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:99990;background:rgba(10,12,24,.72);color:#ffd36a;font:800 12px/1 system-ui,sans-serif;padding:5px 10px;border-radius:99px;border:1px solid rgba(255,211,106,.45);pointer-events:none;display:none;white-space:nowrap}' +
    '#dsDemoEnd{position:fixed;inset:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(6,8,18,.86);padding:18px;box-sizing:border-box;font-family:system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}' +
    '#dsDemoEnd .bx{max-width:360px;width:100%;background:linear-gradient(#1c2140,#11142a);border:2px solid #ffd36a;border-radius:18px;padding:22px 18px 16px;text-align:center;color:#eef1ff;box-shadow:0 10px 40px #000a}' +
    '#dsDemoEnd img{width:84px;height:84px;border-radius:20px;display:block;margin:0 auto 10px;box-shadow:0 4px 14px #0008}' +
    '#dsDemoEnd h2{margin:0 0 8px;font-size:21px;color:#ffd36a}#dsDemoEnd p{margin:0 0 16px;font-size:14px;line-height:1.55;opacity:.92}' +
    '#dsDemoEnd a,#dsDemoEnd button{display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:12px 10px;border-radius:12px;font:800 15px system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0}' +
    '#dsDemoEnd a.g{background:#3ddc84;color:#06240f}#dsDemoEnd a.i{background:#fff;color:#111}#dsDemoEnd button{background:transparent;color:#aab3d6;border:1px solid #444b70;font-weight:700;font-size:13px;margin-top:14px}';
  document.head.appendChild(css);
  var pill = document.createElement('div'); pill.id = 'dsDemoPill'; document.body.appendChild(pill);

  function save() { try { localStorage.setItem(KEY, String(Math.round(used))); } catch (e) {} }
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function reset() {
    try { var ks = []; for (var i = 0; i < localStorage.length; i++) ks.push(localStorage.key(i)); ks.forEach(function (k) { if (/^(infEvoPixel|dsDemo|ds_)/.test(k)) localStorage.removeItem(k); }); } catch (e) {}
    location.href = 'index.html';
  }
  function end() {
    if (shown) return; shown = true; pill.style.display = 'none';
    var H = window.__DEMOH; try { if (H) { H.pz(true); var a = H.ac(); if (a) a.suspend(); } } catch (e) {}
    try { window.__sndHold && window.__sndHold(true); } catch (e) {}
    var w = document.createElement('div'); w.id = 'dsDemoEnd';
    w.innerHTML = '<div class="bx"><img src="icon.png" alt=""><h2></h2><p></p><a class="g" target="_blank" rel="noopener"></a><a class="i" target="_blank" rel="noopener"></a><button type="button"></button></div>';
    w.querySelector('h2').textContent = T[0]; w.querySelector('p').textContent = T[1];
    var g = w.querySelector('a.g'), i = w.querySelector('a.i'), b = w.querySelector('button');
    g.href = PLAY; g.textContent = '▶ ' + T[2]; i.href = IOS; i.textContent = T[3]; b.textContent = '↻ ' + T[4];
    b.onclick = reset;
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown'].forEach(function (k) { w.addEventListener(k, function (e) { e.stopPropagation(); }); });
    window.addEventListener('keydown', function (e) { if (shown) { e.stopPropagation(); e.preventDefault(); } }, true);
    document.body.appendChild(w);
  }
  function tick() {
    var H = window.__DEMOH; if (!H || shown) return;
    var st = H.st(), G = H.G();
    if (st === 'play' && G && !G.demo) {
      if (G !== lastG) { lastG = G; lastT = G.t || 0; }
      var d = (G.t || 0) - lastT; lastT = G.t || 0;
      if (d > 0 && d < 5) { used += d; if (Date.now() - saveAt > 3000) { saveAt = Date.now(); save(); } }
      pill.style.display = 'block'; pill.textContent = '⏳ ' + T[5] + ' ' + fmt(LIMIT - used) + ' ' + T[6];
      if (used >= LIMIT) { save(); end(); }
    } else { pill.style.display = 'none'; lastG = null; }
  }
  setInterval(tick, 250);
  if (used >= LIMIT) setTimeout(end, 300);
})();
