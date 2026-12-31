 /* ============================================================
 游戏厅 ARCADIA · 四种玩法 + 跟读语音
 ------------------------------------------------------------
 · 狙击 sniper：看中文 准星打英文（横向飞碟）
 · 泡泡 bubble：听发音 点破正确的英文泡泡（向上飘）
 · 积木 tiles ：看中文 拖字母拼出单词
 · 跟读 echo ：听 读 回放（MediaRecorder；可选语音识别）
 复习页可以用游戏复习，结束时按 passWord/failWord 记入 1·3·7 节奏。
 ============================================================ */
 const AR_GAMES = [
 { k: 'sniper', n: '单词狙击', ic: 'target', c: '#F2591F', d: '看中文，用准星打中正确的英文单词', tag: '反应 · 认词', tm: '2 分钟' },
 { k: 'bubble', n: '单词泡泡', ic: 'bubble', c: '#0E93B8', d: '听发音，点破写着那个单词的泡泡', tag: '听力 · 眼力', tm: '2 分钟' },
 { k: 'tiles', n: '拼词积木', ic: 'blocks', c: '#7C4DFF', d: '把字母块拼成单词，拼对就点亮', tag: '拼写 · 记忆', tm: '3 分钟' },
 { k: 'fall', n: '单词流星', ic: 'zap', c: '#7C5CFF', d: '看英文，中文方块往下掉，打掉（或接住）对的那个', tag: '英中 · 手快', tm: '2 分钟', modes: [{ k: 'shoot', n: ' 打掉' }, { k: 'catch', n: ' 接住' }] },
 { k: 'echo', n: '跟读洞穴', ic: 'mic', c: '#0FA37F', d: '先听一遍，再跟着读，回放给自己听', tag: '开口说', tm: '3 分钟' },
 ];

 // 游戏里只显示最短的释义，避免长句挤爆卡片
 function gShort(w) {
 const seg = String((w.g && w.g[0]) || '').split('；').map(x => x.trim()).filter(Boolean);
 if (!seg.length) return '';
 let out = seg[0];
 if (out.length <= 10 && seg[1]) out += '；' + seg[1];
 return out.length > 26 ? out.slice(0, 26) + '…' : out;
 }

 function arc() {
 if (!S.arcade || typeof S.arcade !== 'object') S.arcade = {};
 const a = S.arcade;
 if (!a.plays) a.plays = {};
 if (!a.best) a.best = {};
 if (typeof a.echo !== 'number') a.echo = 0;
 return a;
 }

 /* ---------------- 游戏厅首页 ---------------- */
 function renderArcade() {
 const a = arc();
 const plays = Object.keys(a.plays).reduce((s, k) => s + a.plays[k], 0);
 const best = Math.max(0, ...Object.keys(a.best).map(k => a.best[k] || 0));
 const learned = counts().learned;
 const dueN = dueWords(false).length;
 const spotN = spotWords().length;
 const newN = poolCount('new');
 if (!S.arcPool || !POOLS.some(x => x.k === S.arcPool)) S.arcPool = newN ? 'new' : dueN ? 'due' : spotN ? 'spot' : 'new';
 const curPool = S.arcPool;
 const poolN = { new: newN, due: dueN, spot: spotN }[curPool] || 0;

 const cards = AR_GAMES.map(g => {
 const p = a.plays[g.k] || 0, b = a.best[g.k] || 0;
 return `<div class="ar-card" data-g="${g.k}" style="--gc:${g.c}">
 <div class="ar-ic">${I(g.ic)}</div>
 <div class="ar-body">
 <div class="ar-name">${g.n}<span class="ar-tag">${g.tag}</span></div>
 <div class="ar-d">${g.d}</div>
 <div class="ar-meta">${p ? `玩过 ${p} 局 · 最高 ${b} 分` : `还没玩过 · ${g.tm}`}</div>
 </div>
 ${g.modes
 ? `<div class="ar-modes">${g.modes.map(m => `<button class="ar-mbtn" data-g="${g.k}" data-mode="${m.k}">${m.n}</button>`).join('')}</div>`
 : `<div class="ar-go">开始<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></div>`}
 </div>`;
 }).join('');

 $('#arcadeBody').innerHTML = `
 <div class="arc-hero">
 <div class="ah-l">
 <div class="ah-ic">${I("gamepad")}</div>
 <div>
 <h2>游戏厅</h2>
 <p>${learned < 4 ? '先学几个新词，再来玩游戏。游戏只用已经学过的词。' : `用已经学过的 ${learned} 个词来玩，越玩越熟`}</p>
 </div>
 </div>
 <div class="ah-stats">
 <div><b>${plays}</b><span>总局数</span></div>
 <div><b>${best || '—'}</b><span>最高分</span></div>
 <div><b>${a.echo}</b><span>跟读次数</span></div>
 </div>
 </div>

 ${dueN ? `<div class="arc-due">
 <span>今天还有 <b>${dueN}</b> 个词到期没复习</span>
 <button class="btn primary sm" id="arReview">${I("gamepad")}用游戏复习</button>
 <button class="btn ghost sm" id="arNormal">还是用答题复习</button>
 </div>` : ''}

 <div class="poolbar">
 <span class="pb-l">从哪个池子出题</span>
 ${POOLS.map(x => `<button class="pb ${x.k === curPool ? 'on' : ''}" data-pool="${x.k}"><b>${x.n}</b><i>${poolCount(x.k)}</i></button>`).join('')}
 <span class="pb-hint">${poolN ? POOLS.find(x => x.k === curPool).d : '这个池子暂时是空的'}</span>
 </div>

 <div class="section-title">选一个玩法</div>
 <div class="ar-grid">${cards}</div>

 <div class="card pad arc-tip">
 <b>怎么玩才有效果？</b>
 <ul>
 <li><b>单词狙击</b>：看到中文，手要快——练的是中→英。</li>
 <li><b>单词泡泡</b>：只给发音，不给字——练的是听音→中。</li>
 <li><b>拼词积木</b>：一个字母一个字母拼——练的是拼写。记入中→英。</li>
 <li><b>单词流星</b>：看英文，打掉或接住对的中文——练的是英→中。</li>
 <li><b>跟读洞穴</b>：读出来、听回放——练的是开口和发音。</li>
 <li>玩得好会掉星星，和答题的星星能一起拿去换奖励券。复习日从「复习」页点<b>用游戏复习</b>，还会记进 1 · 3 · 7 的节奏里。</li>
 </ul>
 </div>`;

 $$('.ar-card').forEach(el => el.onclick = () => {
 const g = AR_GAMES.find(x => x.k === el.dataset.g);
 startGame(el.dataset.g, g && g.modes ? { mode: g.modes[0].k, pool: S.arcPool } : { pool: S.arcPool });
 });
 $$('.ar-mbtn').forEach(b => b.onclick = ev => {
 ev.stopPropagation();
 startGame(b.dataset.g, { mode: b.dataset.mode, pool: S.arcPool });
 });
 $$('.pb').forEach(b => b.onclick = () => { S.arcPool = b.dataset.pool; save(); renderArcade(); });
 const r1 = $('#arReview'), r2 = $('#arNormal');
 if (r1) r1.onclick = () => chooseGameForReview();
 if (r2) r2.onclick = () => nav('review');
 }

 /* ---------------- 取词：三个池 ---------------- */
 // new 新词（今天学的 + 还没会的老词） / due 待复习（到期且还没会） / spot 抽查（会了未毕业）
 const POOLS = [
 { k: 'new', n: '新词', d: '今天学过的和还没会的' },
 { k: 'due', n: '待复习', d: '今天到期、还没全过的' },
 { k: 'spot', n: '抽查', d: '会了但不到 21 天，抽一下别忘了' },
 ];
 function poolWords(k) {
 if (k === 'due') return dueWords(false);
 if (k === 'spot') return spotWords();
    const t = today();
    const todays = (typeof todayNewWords === 'function') ? todayNewWords().map(w => w.no) : [];
    const inToday = new Set(todays);
    const fresh = [], rest = [];
    for (const w of WS) {
        const r = S.words[w.no];
        if (!r || !r.st || r.grad || isMastered(w.no)) continue;
        if (r.learned === t) fresh.push(w); else rest.push(w);
    }
    const seen = new Set();
    const todaysFirst = WS.filter(w => inToday.has(w.no) && stOf(w.no) >= 1);
    return todaysFirst.concat(fresh, rest).filter(w => (seen.has(w.no) ? false : (seen.add(w.no), true)));
 }
 function poolCount(k) { return poolWords(k).length; }
 function gamePool(n, opts) {
 opts = opts || {};
 let list;
 if (opts.words && opts.words.length) list = opts.words.slice();
 else {
 const pool = opts.pool || 'new';
 list = poolWords(pool);
 // 池子不够时，只退回已经学过的词，不拿没学过的词充数
 if (list.length < 4) list = list.concat(WS.filter(w => stOf(w.no) >= 1 && !isGradOk(w.no)));
 }
 list = list.filter(w => stOf(w.no) >= 1);
 if (opts.plain) list = list.filter(w => /^[A-Za-z]+$/.test(w.w));
 list = shuffle(list).slice(0, n);
 return list;
 }

 function isGradOk(no) { return typeof isGrad === 'function' ? isGrad(no) : false; }
 function startGame(kind, opts) {
 opts = opts || {};
 const probe = gamePool(4, { words: opts.words, pool: opts.pool, plain: kind === 'tiles' });
 if (probe.length < 4) { toast('先学几个新词，再来玩游戏'); return; }
 if (kind === 'sniper' || kind === 'bubble') startFly(kind, opts);
 else if (kind === 'fall') startFall(opts);
 else if (kind === 'tiles') startTiles(opts);
 else if (kind === 'echo') startEcho(opts);
 }

 /* ---------------- 通用：结算 ---------------- */
 let GAME = null;
 function stopGame() {
 const g = GAME; GAME = null;
 if (!g) return;
 if (g.raf) { try { cancelAnimationFrame(g.raf); } catch (e) { } }
 (g.timers || []).forEach(t => { clearTimeout(t); clearInterval(t); });
 if (typeof g.onStop === 'function') { try { g.onStop(); } catch (e) { } }
 try { speechSynthesis.cancel(); } catch (e) { }
 if (REC) micDispose();
 }
 function later(g, fn, ms) { const t = setTimeout(fn, ms); g.timers.push(t); return t; }

 function applySrs(answered, dir) {
 const m = new Map();
 for (const a of answered) m.set(a.no, (m.get(a.no) || false) || !!a.ok);
 let ok = 0, bad = 0;
 for (const [no, good] of m) {
 if (stOf(no) < 1) continue;
 if (good) { passWord(no, dir); ok++; } else { failWord(no, dir); bad++; }
 }
 if (ok + bad) day().review += ok + bad;
 return { ok, bad };
 }

 function showResult(o) {
 stopGame();
 const a = arc();
 a.plays[o.kind] = (a.plays[o.kind] || 0) + 1;
 day().gamePlays = (day().gamePlays || 0) + 1;
 if (typeof checkDailyBonus === 'function') checkDailyBonus();
 const prevBest = a.best[o.kind] || 0;
 const isBest = o.score > prevBest;
 if (isBest) a.best[o.kind] = o.score;

 const score = clamp(Math.round(o.score), 0, 100);
 const stars = starOf(score);
 const gains = [];
 const add = (v, t, ic) => { if (v > 0) gains.push({ v, t, ic: ic || 'star' }); };

 let srs = null;
 if (o.srs && o.answered && o.answered.length) srs = applySrs(o.answered, o.dir);

 const base = o.base != null ? o.base : 3;
 add(base, '完成一局', 'gamepad');
 if (score >= 60) add(2, '通关奖励', 'check');
 if (stars === 3) add(4, '三星表现', 'star');
 if (score === 100) add(3, '满分加成', 'star');
 if (isBest && o.score > 0) add(3, '刷新纪录', 'zap');

 let total = 0;
 gains.forEach(g => total += g.v);
 if (total) award(total, 'game');
 S.stats.sessions++;
 save();
 checkBadges();
 renderTop();

 const color = score >= 80 ? 'var(--gr)' : score >= 60 ? 'var(--ye)' : 'var(--or)';
 const title = o.title || (score === 100 ? '弹无虚发！' : score >= 80 ? '太厉害了！' : score >= 60 ? '打得不错！' : '再来一局试试？');
 const sub = o.sub || '';
 SES = { mode: 'gameResult' };

 $('#ovBar').style.width = '100%';
 $('#ovScore').innerHTML = `得分 <b>${score}</b>`;
 $('#ovBody').innerHTML = `<div class="ov-inner">
 <div class="result">
 <div class="score-ring" id="scoreRing" style="background:conic-gradient(${color} 0deg,#EFE2CF 0)">
 <div class="sr-in"><div class="sr-n" id="scoreNum">0</div><div class="sr-l">SCORE</div></div>
 </div>
 <h2>${esc(title)}</h2>
 <div class="sub">${sub}</div>
 <div class="starrow" id="starrow">${[1, 2, 3].map(n => `<span class="s ${stars >= n ? 'on' : ''}">★</span>`).join('')}</div>
 <div class="gainbox">${gains.map(g => `<div class="gain"><span>${I(g.ic)}</span><span>${esc(g.t)}</span><b>+${g.v}</b></div>`).join('')}</div>
 ${srs ? `<div class="res-srs">这一局的词已记进复习节奏：<b>${srs.ok}</b> 个升级 · <b>${srs.bad}</b> 个明天再来</div>` : ''}
 <div class="result-actions">
 <button class="btn primary" id="btnAgain2">再来一局</button>
 <button class="btn ghost" id="btnBackArcade">回到游戏厅</button>
 </div>
 </div>
 </div>`;

 let cur = 0;
 const numEl = $('#scoreNum'), ring = $('#scoreRing');
 const step = () => {
 cur += Math.max(1, Math.ceil((score - cur) / 8));
 if (cur > score) cur = score;
 numEl.textContent = cur;
 ring.style.background = `conic-gradient(${color} ${cur * 3.6}deg,#EFE2CF 0)`;
 if (cur < score) setTimeout(step, 26);
 };
 setTimeout(step, 120);
 $$('#starrow .s').forEach((s, i) => { if (s.classList.contains('on')) setTimeout(() => s.classList.add('pop'), 320 + i * 150); });
 if (score >= 80) setTimeout(() => { sfxStar(); confetti(window.innerWidth / 2, 150); }, 260);

 $('#btnAgain2').onclick = () => startGame(o.kind, o.opts || {});
 $('#btnBackArcade').onclick = () => { closeOverlay(); nav('arcade'); };
 }

 /* ============================================================
 狙击 / 泡泡：共用的“飞行目标”引擎
 ============================================================ */
 const SFX_SHOT = () => { tone(150, 0.05, 'square', 0.03); tone(90, 0.09, 'sawtooth', 0.025); };
 const SFX_POP = () => { tone(520, 0.07, 'sine', 0.04); tone(880, 0.05, 'sine', 0.03, 0.05); };

 function startFly(mode, opts) {
 const isSniper = mode === 'sniper';
 const words = gamePool(8, { words: opts.words, pool: opts.pool });
 const st = {
 kind: mode, mode, opts, list: words, round: 0, N: 8, hits: 0, shots: 0, missed: 0, roundMiss: 0,
 targets: [], timers: [], raf: 0, lock: false, answered: [], answer: null,
 };
 GAME = st;

 SES = { mode: 'game', kind: mode };
 $('#overlay').hidden = false;
 $('#ovBar').style.width = '0%';
 $('#ovScore').innerHTML = `命中 <b>0</b>/${st.N}`;
 $('#ovBody').innerHTML = `<div class="game ${isSniper ? 'g-sniper' : 'g-bubble'}" id="gRoot">
 <div class="g-top">
 <div class="g-prompt" id="gPrompt"></div>
 <div class="g-stats">
 <span id="gRound">1 / ${st.N}</span>
 <span id="gHit">命中 0</span>
 <span id="gMis">错 0</span>
 </div>
 </div>
 <div class="g-field" id="gField">
 <div class="g-sky"></div>
 <div class="g-layer" id="gLayer"></div>
 <div class="g-cross" id="gCross"></div>
 <div class="g-flash" id="gFlash"></div>
 </div>
 </div>`;

 const field = $('#gField'), layer = $('#gLayer'), prompt = $('#gPrompt'), cross = $('#gCross');
 st.field = field;
 if (!isSniper) cross.remove();

 /* —— 准星跟随 —— */
 if (isSniper) {
 st.hint = document.createElement('div');
 st.hint.className = 'g-tip';
 st.hint.textContent = '移动鼠标瞄准，点击开枪';
 field.appendChild(st.hint);
 const setCross = (x, y) => { cross.style.transform = `translate(${x}px,${y}px)`; };
 setCross(field.clientWidth / 2, field.clientHeight / 2);
 setTimeout(() => {
 const r = field.getBoundingClientRect();
 setCross(r.width / 2, r.height / 2);
 }, 60);
 field.addEventListener('pointermove', e => {
 const r = field.getBoundingClientRect();
 cross.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`;
 });
 field.addEventListener('pointerdown', e => {
 if (st.lock || !$('#gRoot')) return;
 const r = field.getBoundingClientRect();
 const x = e.clientX - r.left, y = e.clientY - r.top;
 if (e.target.closest('.gt')) return;
 st.shots++;
 if (st.hint) { st.hint.remove(); st.hint = null; }
 SFX_SHOT(); shotFx(field, x, y);
 updHud();
 });
 }

 function shotFx(f, x, y) {
 const r = f.getBoundingClientRect();
 const sx = r.width / 2, sy = r.height + 4;
 const len = Math.hypot(x - sx, y - sy);
 const ang = Math.atan2(y - sy, x - sx) * 180 / Math.PI;
 const tr = document.createElement('i');
 tr.className = 'g-tracer';
 tr.style.cssText = `left:${sx}px;top:${sy}px;width:${len}px;transform:rotate(${ang}deg)`;
 layer.appendChild(tr);
 setTimeout(() => tr.remove(), 300);
 const fl = $('#gFlash');
 if (fl) { fl.classList.remove('bang'); void fl.offsetWidth; fl.classList.add('bang'); }
 const hole = document.createElement('i');
 hole.className = 'g-hole';
 hole.style.cssText = `left:${x}px;top:${y}px`;
 layer.appendChild(hole);
 setTimeout(() => hole.remove(), 900);
 }

 function updHud() {
 if (!$('#gRoot')) return;
 $('#gHit').textContent = '命中 ' + st.hits;
 $('#gMis').textContent = '错 ' + st.missed;
 $('#gRound').textContent = Math.min(st.N, st.round + 1) + ' / ' + st.N;
 $('#ovScore').innerHTML = `命中 <b>${st.hits}</b>/${st.N}${isSniper ? ` · 开枪 ${st.shots}` : ''}`;
 }

 function newRound() {
 if (!GAME || GAME !== st) return;
 const ans = st.list[st.round % st.list.length];
 st.answer = ans;
 st.lock = false;
 st.roundMiss = 0;
 layer.innerHTML = '';
 st.targets = [];
 prompt.innerHTML = isSniper
 ? `<span class="g-lb">打中这个意思</span><b>${esc(gShort(ans))}</b><button class="g-snd" id="gSnd" title="听发音">${I("volume", "sm")}</button>`
 : `<span class="g-lb">听一听，点破那个单词</span><b class="g-listen">听发音</b><button class="g-snd" id="gSnd" title="再听一次">${I("repeat", "sm")}</button>`;
 const snd = $('#gSnd');
 if (snd) snd.onclick = () => speak(ans.w);
 if (isSniper) speak(ans.w); else later(st, () => speak(ans.w), 320);

 const others = distract(ans, st.list, 3, w => w.w);
 const opts4 = shuffle([ans].concat(others));
 const W = field.clientWidth || 900, H = field.clientHeight || 460;
 opts4.forEach((w, i) => {
 const el = document.createElement('button');
 el.className = 'gt ' + (isSniper ? 'ufo' : 'bub');
 el.dataset.no = w.no;
 el.innerHTML = `<span>${esc(w.w)}</span>`;
 layer.appendChild(el);
 const t = {
 w, el, dead: false,
 x: isSniper ? (W * (i + 0.5) / 4 + (Math.random() * 60 - 30)) : (W * (i + 0.5) / 4 + (Math.random() * 70 - 35)),
 y: isSniper ? (H * 0.22 + Math.random() * H * 0.46) : (H + 40 - i * (H * 0.17)),
 vx: isSniper ? (Math.random() < 0.5 ? -1 : 1) * (26 + Math.random() * 30) : 0,
 vy: isSniper ? 0 : -(30 + Math.random() * 22),
 ph: Math.random() * 6.28, bob: Math.random() * 6.28,
 };
 el.style.left = t.x + 'px';
 el.style.top = t.y + 'px';
 el.onclick = ev => { ev.stopPropagation(); onTap(t, ev); };
 st.targets.push(t);
 });
 updHud();
 }

 function onTap(t, ev) {
 if (st.lock || t.dead) return;
 st.shots++;
 if (t.w.no === st.answer.no) {
 t.dead = true;
 st.hits++;
 st.answered.push({ no: t.w.no, ok: true });
 t.el.classList.add('boom');
 const b = t.el.getBoundingClientRect();
 burst(b.left + b.width / 2, b.top + b.height / 2, 12, '★');
 if (isSniper) { SFX_SHOT(); shotFx(field, b.left + b.width / 2 - field.getBoundingClientRect().left, b.top + b.height / 2 - field.getBoundingClientRect().top); }
 else SFX_POP();
 sfxOk();
 endRound(true, t.el);
 } else {
 st.missed++; st.roundMiss++;
 st.answered.push({ no: st.answer.no, ok: false });
 sfxBad();
 if (isSniper) { t.dead = true; t.el.classList.add('wrong'); tone(120, 0.12, 'square', 0.03); }
 else { t.dead = true; t.el.classList.add('popout'); SFX_POP(); }
 later(st, () => { if (t.el.parentNode) t.el.remove(); }, 420);
 updHud();
 if (st.roundMiss >= 3 || (st.mode === 'bubble' && !alive())) endRound(false, null);
 }
 }

 function alive() { return st.targets.some(t => !t.dead && t.w.no === st.answer.no); }

 function endRound(ok, node) {
 if (st.lock) return;
 st.lock = true;
 if (node) node.classList.add('boom');
 later(st, () => {
 st.targets.forEach(t => { if (t.el && t.el.parentNode) t.el.remove(); });
 st.targets = [];
 st.round++;
 $('#ovBar').style.width = Math.round(st.round / st.N * 100) + '%';
 if (st.round >= st.N) return finish();
 newRound();
 }, 620);
 }

 function finish() {
 const score = Math.round(st.hits / st.N * 100);
 showResult({
 kind: mode, opts,
 score,
 title: isSniper ? (score === 100 ? '弹无虚发！' : score >= 80 ? '神枪手！' : score >= 60 ? '手感不错！' : '再压压枪 :)') : (score === 100 ? '一个都没漏！' : score >= 80 ? '耳朵真尖！' : score >= 60 ? '抓到几个了！' : '再来泡泡？'),
 sub: `命中 <b>${st.hits}</b> / ${st.N}${isSniper ? ` · 开枪 ${st.shots} 次 · 命中率 ${Math.round(st.hits / Math.max(1, st.shots) * 100)}%` : ''}`,
 answered: st.answered,
 srs: true,
 dir: isSniper ? 'z2e' : 'li',
 base: 3,
 });
 }

 /* —— 主循环 —— */
 let last = 0;
 function tick(ts) {
 if (!GAME || GAME !== st) return;
 if (!st.field || !document.body.contains(st.field)) { stopGame(); return; }
 const dt = Math.min(0.05, ((ts - last) / 1000) || 0.016);
 last = ts;
 const W = field.clientWidth, H = field.clientHeight;
 for (const t of st.targets) {
 if (t.dead) continue;
 if (isSniper) {
 t.x += t.vx * dt;
 t.y += Math.sin(ts / 900 + t.bob) * 0.5;
 if (t.x < 70) { t.x = 70; t.vx = Math.abs(t.vx); }
 if (t.x > W - 70) { t.x = W - 70; t.vx = -Math.abs(t.vx); }
 t.el.style.left = t.x + 'px';
 t.el.style.top = t.y + 'px';
 } else {
 t.y += t.vy * dt;
 t.x += Math.sin(ts / 780 + t.ph) * 0.6;
 t.el.style.left = t.x + 'px';
 t.el.style.top = t.y + 'px';
 if (t.y < -110) {
 t.dead = true; t.el.remove();
 if (t.w.no === st.answer.no) {
 st.missed++; st.answered.push({ no: st.answer.no, ok: false });
 sfxBad(); toast('泡泡跑掉了…');
 endRound(false, null);
 }
 }
 }
 }
 st.raf = requestAnimationFrame(tick);
 }

 newRound();
 st.raf = requestAnimationFrame(tick);
 st.onStop = () => { st.targets.forEach(t => { if (t.el && t.el.parentNode) t.el.remove(); }); };
 }

 /* ============================================================
 单词流星：看英文，中文方块往下掉，打掉 / 接住对的那个
 ============================================================ */
 function startFall(opts) {
 const mode = opts.mode === 'catch' ? 'catch' : 'shoot';
 const words = gamePool(8, { words: opts.words, pool: opts.pool });
 const st = {
 kind: 'fall', mode, opts, list: words, round: 0, N: 8,
 hits: 0, shots: 0, missed: 0, roundMiss: 0,
 targets: [], timers: [], raf: 0, lock: false, answered: [], answer: null,
 };
 GAME = st;

 SES = { mode: 'game', kind: 'fall' };
 $('#overlay').hidden = false;
 $('#ovBar').style.width = '0%';
 $('#ovScore').innerHTML = `命中 <b>0</b>/${st.N}`;
 $('#ovBody').innerHTML = `<div class="game g-rain" id="gRoot">
 <div class="g-top">
 <div class="g-prompt" id="gPrompt"></div>
 <div class="g-stats">
 <span id="gRound">1 / ${st.N}</span>
 <span id="gHit">命中 0</span>
 <span id="gMis">错 0</span>
 </div>
 </div>
 <div class="g-field" id="gField">
 <div class="g-sky"></div>
 <div class="g-layer" id="gLayer"></div>
 ${mode === 'catch' ? '<div class="g-basket" id="gBasket">${I("basket")}</div>' : ''}
 </div>
 </div>`;

 const field = $('#gField'), layer = $('#gLayer'), prompt = $('#gPrompt');
 st.field = field;

 const BW = 124;
 let bx = field.clientWidth / 2;
 const basket = $('#gBasket');
 function placeBasket(x) {
 bx = clamp(x, BW / 2, Math.max(BW / 2, field.clientWidth - BW / 2));
 if (basket) basket.style.left = bx + 'px';
 }
 if (basket) {
 placeBasket(bx);
 field.addEventListener('pointermove', e => {
 const r = field.getBoundingClientRect();
 placeBasket(e.clientX - r.left);
 });
 }

 function updHud() {
 if (!$('#gRoot')) return;
 const h = $('#gHit'), m = $('#gMis'), rd = $('#gRound');
 if (h) h.textContent = '命中 ' + st.hits;
 if (m) m.textContent = '错 ' + st.missed;
 if (rd) rd.textContent = Math.min(st.N, st.round + 1) + ' / ' + st.N;
 $('#ovScore').innerHTML = `命中 <b>${st.hits}</b>/${st.N}`;
 }

 function kill(t, cls) {
 if (t.dead) return;
 t.dead = true;
 if (t.el) t.el.classList.add(cls || 'boom');
 later(st, () => { if (t.el && t.el.parentNode) t.el.remove(); }, 400);
 }

 function hit(t) {
 if (st.lock) return;
 st.hits++;
 st.answered.push({ no: st.answer.no, ok: true });
 sfxOk();
 if (t.el) {
 const r = t.el.getBoundingClientRect();
 burst(r.left + r.width / 2, r.top + r.height / 2, 14, '★');
 }
 kill(t, 'boom');
 updHud();
 endRound(true);
 }

 function mistake(t) {
 st.missed++; st.roundMiss++;
 st.answered.push({ no: st.answer.no, ok: false });
 sfxBad();
 kill(t, 'wrong');
 updHud();
 if (st.roundMiss >= 3) endRound(false);
 }

 function onShoot(t) {
 if (st.lock || t.dead) return;
 st.shots++;
 if (t.w.no === st.answer.no) hit(t);
 else mistake(t);
 }

 function overflow(t) {
 if (t.dead) return;
 if (t.w.no === st.answer.no) {
 if (st.lock) return;
 st.missed++;
 st.answered.push({ no: st.answer.no, ok: false });
 sfxBad();
 toast('漏掉了…');
 kill(t, 'wrong');
 updHud();
 endRound(false);
 } else {
 kill(t, 'fade');
 }
 }

 function newRound() {
 if (!GAME || GAME !== st || !$('#gRoot')) return;
 if (st.round >= st.N) return finish();
 layer.innerHTML = '';
 st.targets = []; st.roundMiss = 0; st.lock = false;

 const ans = st.list[st.round % st.list.length];
 st.answer = ans;
 prompt.innerHTML = `<span class="g-lb">${mode === 'catch' ? '接住这个意思' : '打掉这个意思'}</span><b>${esc(ans.w)}</b><button class="g-snd" id="gSnd" title="听发音">${I("volume", "sm")}</button>`;
 const snd = $('#gSnd');
 if (snd) snd.onclick = () => speak(ans.w);
 later(st, () => speak(ans.w), 240);

 const others = distract(ans, st.list, 3, w => (w.g && w.g[0]) || '');
 const opts4 = shuffle([ans].concat(others));
 const W = field.clientWidth;
 opts4.forEach((w, i) => {
 const el = document.createElement('button');
 el.className = 'gt rock';
 el.innerHTML = `<span>${esc(gShort(w))}</span>`;
 layer.appendChild(el);
 const bw = el.offsetWidth || 140, bh = el.offsetHeight || 44;
 let x = (W * (i + 0.5) / 4) + (Math.random() * 36 - 18);
 x = clamp(x, bw / 2 + 8, Math.max(bw / 2 + 8, W - bw / 2 - 8));
 const t = { w, el, dead: false, x, y: -bh - 10 - i * 84, vy: 92 + st.round * 8 + Math.random() * 34, bw, bh };
 el.style.left = x + 'px';
 el.style.top = t.y + 'px';
 if (mode === 'shoot') el.onclick = ev => { ev.stopPropagation(); onShoot(t); };
 st.targets.push(t);
 });
 updHud();
 }

 function endRound() {
 if (st.lock) return;
 st.lock = true;
 later(st, () => {
 st.targets.forEach(t => { if (t.el && t.el.parentNode) t.el.remove(); });
 st.targets = [];
 st.round++;
 $('#ovBar').style.width = Math.round(st.round / st.N * 100) + '%';
 if (st.round >= st.N) return finish();
 newRound();
 }, 780);
 }

 function finish() {
 const score = Math.round(st.hits / st.N * 100);
 showResult({
 kind: 'fall', opts, score,
 title: score === 100 ? '一个都没漏！' : score >= 80 ? '眼疾手快！' : score >= 60 ? '接得不错！' : '再来一串流星？',
 sub: `命中 <b>${st.hits}</b> / ${st.N} · 打错 <b>${st.missed}</b> 次`,
 answered: st.answered,
 srs: true,
 dir: 'e2z',
 base: 3,
 });
 }

 let last = 0;
 function tick(ts) {
 if (!GAME || GAME !== st) return;
 if (!st.field || !document.body.contains(st.field)) { stopGame(); return; }
 const dt = Math.min(0.05, ((ts - last) / 1000) || 0.016);
 last = ts;
 const H = field.clientHeight;
 for (const t of st.targets) {
 if (t.dead) continue;
 t.y += t.vy * dt;
 t.el.style.top = t.y + 'px';
 if (mode === 'catch') {
 const cy = t.y + t.bh / 2, cx = t.x;
 if (cy > H - 92 && cy < H - 2 && Math.abs(cx - bx) < BW / 2 + t.bw / 2 - 10) { hit(t); continue; }
 }
 if (t.y > H - 2) overflow(t);
 }
 st.raf = requestAnimationFrame(tick);
 }

 newRound();
 st.raf = requestAnimationFrame(tick);
 }

 /* ============================================================
 拼词积木
 ============================================================ */
 function startTiles(opts) {
 const list = gamePool(6, { words: opts.words, plain: true, pool: opts.pool });
 const st = { kind: 'tiles', opts, list, i: 0, ok: 0, answered: [], timers: [], filled: [] };
 GAME = st;
 SES = { mode: 'game', kind: 'tiles' };
 $('#overlay').hidden = false;
 $('#ovBar').style.width = '0%';
 $('#ovScore').innerHTML = `拼对 <b>0</b>/${st.list.length}`;
 $('#ovBody').innerHTML = `<div class="game g-tiles"><div class="game-inner">
 <div class="t-head">
 <div class="t-zh" id="tZh"></div>
 <div class="t-ph" id="tPh"></div>
 </div>
 <div class="t-slots" id="tSlots"></div>
 <div class="t-bank" id="tBank"></div>
 <div class="t-foot">
 <button class="btn ghost sm" id="tClear">清空</button>
 <button class="btn ghost sm" id="tHint">${I("lightbulb", "sm")}提示一个字母</button>
 <span class="t-prog" id="tProg"></span>
 </div>
 </div></div>`;

 const $zh = $('#tZh'), $ph = $('#tPh'), $slots = $('#tSlots'), $bank = $('#tBank');

 function paint() {
 const w = st.list[st.i];
 if (!w) return finish();
 $zh.textContent = gShort(w);
 $ph.textContent = w.ph || '';
 $('#tProg').textContent = `${st.i + 1} / ${st.list.length}`;
 st.filled = new Array(w.w.length).fill(null);
 const letters = w.w.toLowerCase().split('');
 const extra = shuffle('abcdefghijklmnopqrstuvwxyz'.split('').filter(c => !letters.includes(c))).slice(0, Math.min(3, Math.max(2, Math.ceil(letters.length / 3))));
 st.bank = shuffle(letters.map((c, i) => ({ c, id: 'a' + i })).concat(extra.map((c, i) => ({ c, id: 'x' + i }))));

 $slots.innerHTML = letters.map((_, i) => `<button class="t-slot" data-i="${i}"></button>`).join('');
 $bank.innerHTML = st.bank.map(t => `<button class="t-tile" data-id="${t.id}">${t.c}</button>`).join('');
 bind();
 $('#ovScore').innerHTML = `拼对 <b>${st.ok}</b>/${st.list.length}`;
 $('#ovBar').style.width = Math.round(st.i / st.list.length * 100) + '%';
 }

 function bind() {
 $$('.t-tile').forEach(el => el.onclick = () => {
 if (el.classList.contains('used')) return;
 const w = st.list[st.i];
 const k = st.filled.indexOf(null);
 if (k < 0) return;
 st.filled[k] = el.dataset.id;
 el.classList.add('used');
 const s = $slots.children[k];
 s.textContent = el.textContent;
 s.classList.add('on');
 s.dataset.tid = el.dataset.id;
 tone(560, 0.05, 'sine', 0.03);
 if (st.filled.indexOf(null) < 0) check();
 });
 $$('.t-slot').forEach(el => el.onclick = () => {
 const k = +el.dataset.i;
 if (!st.filled[k]) return;
 const tid = st.filled[k];
 st.filled[k] = null;
 el.textContent = ''; el.classList.remove('on');
 const t = $(`.t-tile[data-id="${tid}"]`);
 if (t) t.classList.remove('used');
 tone(380, 0.05, 'sine', 0.025);
 });
 }

 function check() {
 const w = st.list[st.i];
 const got = st.filled.map(id => (st.bank.find(b => b.id === id) || {}).c || '').join('');
 if (got === w.w.toLowerCase()) {
 st.ok++;
 st.answered.push({ no: w.no, ok: true });
 sfxOk();
 $$('.t-slot').forEach((s, i) => later(st, () => s.classList.add('good'), i * 55));
 speak(w.w);
 const b = $slots.getBoundingClientRect();
 burst(b.left + b.width / 2, b.top + b.height / 2, 10, '✦');
 later(st, () => { st.i++; paint(); }, 700);
 } else {
 sfxBad();
 $slots.classList.add('shake');
 later(st, () => $slots.classList.remove('shake'), 380);
 later(st, () => {
 st.filled = st.filled.map(() => null);
 $$('.t-slot').forEach(s => { s.textContent = ''; s.classList.remove('on'); });
 $$('.t-tile').forEach(t => t.classList.remove('used'));
 }, 420);
 }
 }

 $('#tClear').onclick = () => {
 st.filled = st.filled.map(() => null);
 $$('.t-slot').forEach(s => { s.textContent = ''; s.classList.remove('on'); });
 $$('.t-tile').forEach(t => t.classList.remove('used'));
 };
 $('#tHint').onclick = () => {
 const w = st.list[st.i];
 const k = st.filled.indexOf(null);
 if (k < 0) return;
 const need = w.w.toLowerCase()[k];
 const tile = $$('.t-tile').find(t => t.textContent === need && !t.classList.contains('used'));
 if (tile) { tile.classList.add('hint'); later(st, () => tile.classList.remove('hint'), 1200); tile.click(); }
 };

 function finish() {
 const score = Math.round(st.ok / st.list.length * 100);
 showResult({
 kind: 'tiles', opts, score,
 title: score === 100 ? '全拼对了！' : score >= 80 ? '拼写高手！' : score >= 50 ? '再拼几个？' : '慢慢来，先看清字母',
 sub: `拼对 <b>${st.ok}</b> / ${st.list.length} 个单词`,
 answered: st.answered, srs: true, dir: 'z2e',
 });
 }

 paint();
 st.onStop = () => { };
 }

 /* ============================================================
 跟读洞穴（MediaRecorder 录音 + 可选语音识别）
 ============================================================ */
 let REC = null;
 function micDispose() {
 if (!REC) return;
 try { if (REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); } catch (e) { }
 try { if (REC.stream) REC.stream.getTracks().forEach(t => t.stop()); } catch (e) { }
 try { if (REC.url) URL.revokeObjectURL(REC.url); } catch (e) { }
 REC = null;
 }
 const SR_OK = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);

 function listenOnce(ms) {
 return new Promise(resolve => {
 const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
 if (!SR) return resolve(null);
 let r;
 try { r = new SR(); } catch (e) { return resolve(null); }
 r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5; r.continuous = false;
 let done = false;
 const fin = txt => { if (done) return; done = true; try { r.stop(); } catch (e) { } resolve(txt); };
 r.onresult = ev => { let t = ''; try { t = ev.results[0][0].transcript || ''; } catch (e) { } fin(t); };
 r.onerror = () => fin(null);
 r.onend = () => fin(null);
 setTimeout(() => fin(null), ms || 3000);
 try { r.start(); } catch (e) { fin(null); }
 });
 }

 function startEcho(opts) {
 const list = gamePool(6, { words: opts.words, pool: opts.pool });
 const st = { kind: 'echo', opts, list, i: 0, done: 0, answered: [], timers: [] };
 GAME = st;
 SES = { mode: 'game', kind: 'echo' };
 $('#overlay').hidden = false;
 $('#ovBar').style.width = '0%';
 $('#ovScore').innerHTML = `跟读 <b>0</b>/${list.length}`;
 $('#ovBody').innerHTML = `<div class="game g-echo"><div class="game-inner">
 <div class="e-top"><span id="eProg"></span><span class="e-tip" id="eTip">先听一遍，再跟着读</span></div>
 <div class="e-card">
 <div class="e-word" id="eWord"></div>
 <div class="e-ph" id="ePh"></div>
 <div class="e-zh" id="eZh"></div>
 </div>
 <div class="e-mic-wrap">
 <button class="e-mic" id="eMic"><svg viewBox="0 0 24 24"><path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg><span>点我说话</span></button>
 <div class="e-bars" id="eBars"></div>
 </div>
 <div class="e-acts">
 <button class="btn ghost" id="ePlay">${I("volume", "sm")}听一遍</button>
 <button class="btn ghost" id="eMine" disabled>▶ 听我的</button>
 <button class="btn primary" id="eNext">读对了 ✓</button>
 </div>
 <div class="e-judge" id="eJudge"></div>
 </div></div>`;

 const $w = $('#eWord'), $ph = $('#ePh'), $zh = $('#eZh'), $tip = $('#eTip'), $judge = $('#eJudge');
 const $mic = $('#eMic'), $bars = $('#eBars'), $mine = $('#eMine'), $next = $('#eNext'), $play = $('#ePlay');
 let audioEl = null;

 function paint() {
 const w = st.list[st.i];
 if (!w) return finish();
 $w.textContent = w.w;
 $ph.textContent = w.ph || '';
 $zh.textContent = gShort(w);
 $('#eProg').textContent = `${st.i + 1} / ${st.list.length}`;
 $judge.innerHTML = '';
 $judge.className = 'e-judge';
 $tip.textContent = '先听一遍，再点一下麦克风读给我听';
 $mine.disabled = true;
 if (audioEl) { try { audioEl.pause(); } catch (e) { } audioEl = null; }
 $('#ovBar').style.width = Math.round(st.i / st.list.length * 100) + '%';
 $('#ovScore').innerHTML = `跟读 <b>${st.done}</b>/${st.list.length}`;
 later(st, () => speak(w.w), 260);
 }

 $play.onclick = () => speak(st.list[st.i].w);

 /* —— 录音 —— */
 async function startRec() {
 if (REC) return;
 $tip.textContent = '正在请求麦克风权限…（第一次会弹小窗，点允许）';
 try {
 const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
 const mr = new MediaRecorder(stream);
 const chunks = [];
 mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
 mr.onstop = () => {
 try { stream.getTracks().forEach(t => t.stop()); } catch (e) { }
 if (!chunks.length) return;
 const blob = new Blob(chunks, { type: chunks[0].type || 'audio/webm' });
 if (REC && REC.url) URL.revokeObjectURL(REC.url);
 if (!REC) REC = {};
 REC.url = URL.createObjectURL(blob);
 $mine.disabled = false;
 $tip.textContent = '听听自己的发音，像不像？';
 };
 REC = { stream, mr, chunks };
 mr.start();
 $mic.classList.add('rec');
 $bars.classList.add('on');
 $tip.textContent = '正在录音，把单词读一遍（再点一次结束）';
 clearTimeout(REC.timer);
 REC.timer = setTimeout(() => stopRec(), 4000);
 } catch (e) {
 $tip.textContent = '没有麦克风权限：可以先听发音，跟着大声读';
 toast('无法录音，可以只听发音跟着读');
 }
 }
 function stopRec() {
 clearTimeout(REC && REC.timer);
 try { if (REC && REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); } catch (e) { }
 $mic.classList.remove('rec');
 $bars.classList.remove('on');
 }
 $mic.onclick = () => {
 if (REC && REC.mr && REC.mr.state === 'recording') return stopRec();
 startRec();
 };

 $mine.onclick = () => {
 if (!REC || !REC.url) return;
 try { if (audioEl) audioEl.pause(); } catch (e) { }
 audioEl = new Audio(REC.url);
 audioEl.play().catch(() => toast('播放失败了'));
 if (SR_OK()) showJudge();
 };

 function showJudge() {
 $judge.className = 'e-judge show';
 $judge.innerHTML = `<button class="btn ghost sm" id="eAI">让电脑听听我读得对不对</button><span class="small muted">或自己判断</span>`;
 $('#eAI').onclick = async () => {
 $('#eAI').disabled = true;
 $('#eAI').textContent = '在听了…请再读一遍';
 const txt = await listenOnce(3000);
 const target = st.list[st.i].w.toLowerCase().replace(/[^a-z ]/g, '');
 const heard = (txt || '').toLowerCase().replace(/[^a-z ]/g, '').trim();
 if (txt === null) {
 $('#eAI').textContent = '这台电脑听不了（用 Chrome/Edge 可以）';
 return;
 }
 const hit = heard && (heard.includes(target.split(' ')[0]) || target.split(' ').some(p => p && heard.includes(p)));
 $judge.className = 'e-judge show ' + (hit ? 'good' : 'bad');
 $judge.innerHTML = hit
 ? `我听到的是「${esc(txt)}」，读对了`
 : `我听成了「${esc(txt || '…')}」，再试一次？还是自己判断吧`;
 if (hit) { award(1); st.done++; $('#ovScore').innerHTML = `跟读 <b>${st.done}</b>/${st.list.length}`; sfxStar(); }
 };
 }

 $next.onclick = () => {
 st.done++;
 arc().echo++;
 st.answered.push({ no: st.list[st.i].no, ok: true });
 sfxOk();
 toast('+1 朵小火花');
 later(st, () => { st.i++; paint(); }, 320);
 };

 function finish() {
 const n = st.done;
 const score = Math.round(n / st.list.length * 100);
 showResult({
 kind: 'echo', opts, score,
 title: score >= 100 ? '开口就是胜利！' : score >= 60 ? '读得越来越顺了！' : '敢读就很棒',
 sub: `跟读 <b>${n}</b> / ${st.list.length} 个单词${SR_OK() ? ' · 电脑也可以帮你听' : ''}`,
 base: 2,
 });
 }

 paint();
 st.onStop = () => { if (audioEl) { try { audioEl.pause(); } catch (e) { } } };
 }

 /* ---------------- 用游戏复习 ---------------- */
 function chooseGameForReview() {
 const due = dueWords(false).slice(0, typeof reviewLimit === 'function' ? reviewLimit() : 20);
 if (!due.length) { toast('今天没有到期的单词'); return; }
 const picks = AR_GAMES.filter(g => g.k !== 'echo');
 openModal(`<div class="mHead"><div style="font-size:18px;font-weight:800">用哪种玩法复习？</div><button class="mClose" data-close>✕</button></div>
 <div class="mBody">
 <p style="font-size:13px;color:var(--ink2);line-height:1.7;margin:0 0 12px">今天有 <b>${due.length}</b> 个词到期，用游戏过一遍，答对的会照常升级，答错的明天再来。</p>
 <div class="gr-pick">
 ${picks.map(g => `<button class="gr-btn" data-k="${g.k}"><span class="gr-ic">${I(g.ic)}</span><b>${g.n}</b><i>${g.tag}</i></button>`).join('')}
 </div>
 </div>`);
 $$('.gr-btn').forEach(b => b.onclick = () => {
 closeModal();
 startGame(b.dataset.k, { words: due, srs: true });
 });
 }
