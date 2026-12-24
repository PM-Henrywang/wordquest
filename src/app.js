/* ================= 单词大冒险 · WordQuest 1604 ================= */
(function () {
 'use strict';

 /* ---------- utils ---------- */
 const $ = (s, r) => (r || document).querySelector(s);
 const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const ICONS = {
 bubble: '<circle cx="12" cy="12" r="8.6"/><path d="M8.4 10.2a4.2 4.2 0 0 1 3.2-2.9"/>',
 home:'<path d="M4 10.6 12 4l8 6.6V20a1 1 0 0 1-1 1h-4.6v-6H9.6v6H5a1 1 0 0 1-1-1z"/>',
 repeat:'<path d="M4 10V9a4 4 0 0 1 4-4h11"/><path d="m16 2 3 3-3 3"/><path d="M20 14v1a4 4 0 0 1-4 4H5"/><path d="m8 22-3-3 3-3"/>',
 gamepad:'<rect x="2.5" y="7" width="19" height="10.5" rx="5.2"/><path d="M6.5 10.2v4M4.5 12.2h4"/><circle cx="16" cy="11" r=".9"/><circle cx="18.4" cy="13.4" r=".9"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v18h4.5A2.5 2.5 0 0 0 20 18.5z"/>',
 gift:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12"/><path d="M8.2 9a2.4 2.4 0 1 1 0-4.8C9.9 4.2 12 9 12 9"/><path d="M15.8 9a2.4 2.4 0 1 0 0-4.8C14.1 4.2 12 9 12 9"/>',
 award:'<circle cx="12" cy="9" r="5"/><path d="m8.6 13.4-1.4 7 4.8-2.5 4.8 2.5-1.4-7"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
 flame:'<path d="M12 21c3.4 0 5.8-2.3 5.8-5.4 0-3.9-3.4-5.4-4.4-9.1-1.4 1.9-2 3.6-2 5 0 1.1.5 2 1.1 2.6-.4-1.7.4-3.2 1.2-4 .6 2.6.9 4.5.9 5.6 0 2.7-1.4 4.3-2.6 4.3"/><path d="M12 21c-2.7 0-4.5-1.8-4.5-4.3 0-1.5.9-2.7 1.7-3.6"/>',
 star:'<path d="m12 3.6 2.5 5.4 5.9.7-4.4 4.1 1.2 5.8-5.2-3-5.2 3 1.2-5.8L3.6 9.7l5.9-.7z"/>',
 volume:'<path d="M4 9.4h3L12 5v14l-5-4.4H4z"/><path d="M15.4 8.6a5 5 0 0 1 0 6.8"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/>',
 mute:'<path d="M4 9.4h3L12 5v14l-5-4.4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',
 search:'<circle cx="11" cy="11" r="6.4"/><path d="m15.8 15.8 4.7 4.7"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 check:'<path d="m4.6 12.4 4.9 4.9L19.6 6.8"/>',
 play:'<path d="M8 5.4v13.2L19 12z"/>',
 arrowRight:'<path d="M4 12h14.5"/><path d="m13.5 7 5 5-5 5"/>',
 clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3 1.9"/>',
 target:'<circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="3.9"/><circle cx="12" cy="12" r="1"/>',
 blocks:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><path d="M17 13.4v6.2M13.9 16.5h6.2"/>',
 zap:'<path d="M13.2 3 5.6 13.4h5.2L10 21l7.6-10.4h-5.2z"/>',
 mic:'<rect x="9" y="2.8" width="6" height="11" rx="3"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0"/><path d="M12 17.8V21"/>',
 lightbulb:'<path d="M9.4 17.4h5.2"/><path d="M10.4 20.6h3.2"/><path d="M12 3a5.8 5.8 0 0 0-3.4 10.5v3.9h6.8v-3.9A5.8 5.8 0 0 0 12 3z"/>',
 chart:'<path d="M4 20h16"/><path d="M7.5 20v-5.6M12 20V7.6M16.5 20v-8.6"/>',
 inbox:'<path d="M4 13.4 6.2 5h11.6L20 13.4V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 13.4h4.1l1.4 2.9h5l1.4-2.9H20"/>',
 settings:'<path d="M4 7.2h8.4M17.6 7.2H20"/><path d="M4 12h2.6M11.8 12H20"/><path d="M4 16.8h6.4M15.6 16.8H20"/><circle cx="15" cy="7.2" r="2.1"/><circle cx="9.2" cy="12" r="2.1"/><circle cx="13" cy="16.8" r="2.1"/>',
 heart:'<path d="M12 20.2S4.8 15.8 4.8 10.9A4 4 0 0 1 12 7.9a4 4 0 0 1 7.2 3c0 4.9-7.2 9.3-7.2 9.3z"/>',
 database:'<ellipse cx="12" cy="6" rx="7" ry="2.9"/><path d="M5 6v12c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V6"/><path d="M5 12c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9"/>',
 info:'<circle cx="12" cy="12" r="8.4"/><path d="M12 11v5.6"/><circle cx="12" cy="8" r=".9"/>',
 ticket:'<path d="M3.4 8.2A2 2 0 0 1 5.4 6.2h13.2a2 2 0 0 1 2 2v1.8a2 2 0 0 0 0 4v1.8a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2v-1.8a2 2 0 0 0 0-4z"/><path d="M14 6.4v11.2"/>',
 trophy:'<path d="M7.4 4h9.2v4.8a4.6 4.6 0 0 1-9.2 0z"/><path d="M7.4 5.4H4.8V7a3.4 3.4 0 0 0 3.4 3.4M16.6 5.4h2.6V7a3.4 3.4 0 0 1-3.4 3.4"/><path d="M12 13.6v4.2M8.6 20.4h6.8"/>',
 calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3.2v3.6M16 3.2v3.6"/>',
 basket:'<path d="M4 9.2h16l-1.6 9.4a1.6 1.6 0 0 1-1.6 1.3H7.2a1.6 1.6 0 0 1-1.6-1.3z"/><path d="M8.6 9.2 12 3.4l3.4 5.8"/>',
 spark:'<path d="M12 3.4v4.8M12 15.8v4.8M3.4 12h4.8M15.8 12h4.8"/><path d="m6.6 6.6 3.4 3.4M14 14l3.4 3.4M17.4 6.6 14 10M10 14l-3.4 3.4"/>',
 lock:'<rect x="5" y="10.4" width="14" height="10" rx="2"/><path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4"/>',
 window:'<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9h17"/><circle cx="6.4" cy="6.8" r=".8"/><circle cx="9" cy="6.8" r=".8"/>'
};
const I = (n, cls) => `<svg class="i ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;
 const pad2 = n => String(n).padStart(2, '0');
 const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
 const cap = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n) + '…' : s; };
 const pick = a => a[Math.floor(Math.random() * a.length)];
 const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
 const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

 /* ---------- date ---------- */
 function today() { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
 function dayOf(s) { return Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); }
 function addD(s, n) { const d = new Date(dayOf(s) + n * 86400000); return d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()); }
 function diffD(a, b) { return Math.round((dayOf(a) - dayOf(b)) / 86400000); }
 function last7() { const t = today(), out = []; for (let i = 6; i >= 0; i--) out.push(addD(t, -i)); return out; }

 /* ---------- words ---------- */
 const RAW = window.__WORDS__ || [];
 const WS = RAW.map(a => ({ no: a[0], w: a[1], ph: a[2], g: a[3] || [], tip: a[4] || [], ex: a[5] ? { en: a[5], zh: a[6] } : null }));
 const BY = new Map(WS.map(w => [w.no, w]));
 const TOTAL = WS.length;

 const PER = 40, NLEV = 40;
 const LEVELS = [];
 for (let i = 0; i < NLEV; i++) {
 const from = i * PER + 1;
 const to = i === NLEV - 1 ? TOTAL : (i + 1) * PER;
 LEVELS.push({ i, from, to, list: WS.slice(from - 1, to) });
 }
 const CHS = [
 { n: '启程港', ic: '', c: '#3D7BFF', bg: '#EAF1FF' },
 { n: '迷雾森林', ic: '', c: '#14B88A', bg: '#E3F8F1' },
 { n: '糖果山谷', ic: '', c: '#FF6FA5', bg: '#FFEDF4' },
 { n: '云端阶梯', ic: '', c: '#8B5CF6', bg: '#F2ECFF' },
 { n: '星光沙漠', ic: '', c: '#E9A100', bg: '#FFF6DA' },
 { n: '海底遗迹', ic: '', c: '#0EA5C6', bg: '#E3F7FB' },
 { n: '极光雪原', ic: '', c: '#5B8DEF', bg: '#EAF1FF' },
 { n: '单词之城', ic: '', c: '#F2591F', bg: '#FFF0E6' },
 ];
 const CHAPTERS = CHS.map((m, i) => ({ ...m, i, levels: LEVELS.slice(i * 5, i * 5 + 5) }));

 function levelOf(no) { return LEVELS[clamp(Math.ceil(no / PER) - 1, 0, NLEV - 1)]; }

 /* ---------- shop ---------- */
 const SHOP = [
 { k: 'hug', n: '一个拥抱', ic: '', p: 20, c: '陪伴', d: '认真抱一下，不许敷衍' },
 { k: 'kiss', n: '一句当面夸奖', ic: '', p: 25, c: '陪伴', d: '家长当面说出具体哪里做得好' },
 { k: 'candy', n: '一份小点心', ic: '', p: 30, c: '吃的', d: '自己挑口味' },
 { k: 'drink', n: '一瓶喜欢的饮料', ic: '', p: 40, c: '吃的', d: '和家长一起选' },
 { k: 'latiao', n: '一份自己选的零食', ic: '', p: 45, c: '吃的', d: '在家里已有的零食里挑一份' },
 { k: 'xiaohuanxiong', n: '一份小食拼盘', ic: '', p: 60, c: '吃的', d: '家长准备一小份，慢慢吃' },
 { k: 'ice', n: '一支冰淇淋', ic: '', p: 70, c: '吃的', d: '出门的时候兑现' },
 { k: 'cartoon', n: '多看 30 分钟动画', ic: '', p: 80, c: '特权', d: '周末用，先写完作业' },
 { k: 'game20', n: '多玩 20 分钟游戏', ic: 'gamepad', p: 90, c: '特权', d: '和家长约好时间，不用在睡前' },
 { k: 'cookie', n: '和家人一起做点心', ic: 'gift', p: 120, c: '陪伴', d: '你负责搅拌或按模具，家长负责炉火' },
 { k: 'book', n: '挑一本新书', ic: '', p: 140, c: '惊喜', d: '书店里自己挑，家长把关' },
 { k: 'park', n: '周末去公园玩', ic: '', p: 150, c: '出门', d: '带上球或滑板，玩一下午' },
 { k: 'takeout', n: '选一次外卖或外食', ic: '', p: 180, c: '吃的', d: '自己选，家长下单' },
 { k: 'late', n: '晚睡 30 分钟', ic: '', p: 200, c: '特权', d: '第二天不用早起才用' },
 { k: 'movie', n: '家庭电影之夜', ic: 'play', p: 220, c: '陪伴', d: '你选片，家人一起看' },
 { k: 'mystery', n: '神秘小礼物', ic: 'gift', p: 300, c: '惊喜', d: '家长准备，先不要问是什么' },
 { k: 'trip', n: '周末家庭出游', ic: '', p: 400, c: '出门', d: '半天时间，你来提议去哪里' },
 ];
 function shopItem(key) {
 const base = SHOP.find(x => x.k === key) || { k: key, n: key, ic: 'gift', p: 0, c: '', d: '' };
 const over = S && S.settings && S.settings.rewardText && S.settings.rewardText[key];
 if (!over) return base;
 return { ...base, n: (over.n || base.n), d: (over.d || base.d) };
 }

 /* ---------- state ---------- */
 const KEY = 'wq1604_v1';
 let MEM = null;
 let S = null;
 let PAGE = 'today';
 let WQ = { q: '', status: 'all', level: 'all', limit: 120 };
 let SES = null;

 function defaultState() {
 return {
 v: 1, stars: 0, xp: 0, startNo: 0,
        plan: { date: '', from: 0, to: 0 },
 settings: { dailyNew: 20, dailyReview: 20, tts: true, sfx: true, rate: 0.9, momMsg: '每天进步一点点，家长都看在眼里。', parentPin: '', rewardText: {} },
 words: {},
 streak: { cur: 0, best: 0, last: '', ms: {} },
 days: {},
 quests: { date: '', claimed: {} },
 levels: {},
 coupons: [],
 rewards: [],
 badges: {},
 stats: { perfect: 0, progress: 0, sessions: 0, correct: 0, wrong: 0, earned: 0, bestNew: 0, bestReview: 0 },
 arcade: { plays: {}, best: {}, echo: 0 },
 };
 }
 function load() {
 try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch (e) { }
 try { if (MEM) return JSON.parse(MEM); } catch (e) { }
 return null;
 }
 let saveTimer = null;
 function save() {
 const txt = JSON.stringify(S);
 try { localStorage.setItem(KEY, txt); MEM = null; }
 catch (e) { MEM = txt; }
 }
 function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 250); }

 function ensure() {
 const d = defaultState();
 for (const k in d) if (S[k] === undefined) S[k] = d[k];
 for (const k in d.settings) if (S.settings[k] === undefined) S.settings[k] = d.settings[k];
 for (const k in d.stats) if (S.stats[k] === undefined) S.stats[k] = d.stats[k];
 for (const k in d.streak) if (S.streak[k] === undefined) S.streak[k] = d.streak[k];
 migrateLegacyMastered();
 if (!S.settings.rewardText || typeof S.settings.rewardText !== 'object' || Array.isArray(S.settings.rewardText)) S.settings.rewardText = {};
 if (S.settings.momMsg === '每天进步一点点，妈妈都看在眼里。') S.settings.momMsg = '每天进步一点点，家长都看在眼里。';
 }
 function migrateLegacyMastered() {
 if (!S || !S.words) return;
 for (const no in S.words) {
 const r = S.words[no];
 if (!r || r.grad) continue;
 if (!r.dir) r.dir = { e2z: 0, z2e: 0, li: 0 };
 if (r.st >= 4) {
 r.dir.e2z = 1; r.dir.z2e = 1; r.dir.li = 1;
 r.st = 3;
 if (!r.mAt) r.mAt = r.last || today();
 if (!r.due) r.due = addD(today(), 7);
 }
 }
 }
 function rollDay() {
 const t = today();
 if (!S.quests || S.quests.date !== t) S.quests = { date: t, claimed: {} };
 }
 function day() {
 const t = today();
 if (!S.days[t]) S.days[t] = { learn: 0, review: 0, correct: 0, wrong: 0, stars: 0, challenge: 0, gamePlays: 0, bonus: 0 };
 return S.days[t];
 }
 const DIRS = ['e2z', 'z2e', 'li'];
 const DIR_LABEL = { e2z: '英→中', z2e: '中→英', li: '听音→中' };
 function rec(no) {
 if (!S.words[no]) S.words[no] = { st: 0, due: '', learned: '', ok: 0, bad: 0, last: '', dir: { e2z: 0, z2e: 0, li: 0 }, mAt: '', grad: 0 };
 const r = S.words[no];
 if (!r.dir) r.dir = { e2z: 0, z2e: 0, li: 0 };
 return r;
 }
 function dirCount(r) { return r && r.dir ? DIRS.reduce((n, k) => n + (r.dir[k] ? 1 : 0), 0) : 0; }
 function kindDir(kind) {
 if (kind === 'li' || kind === 'listen') return 'li';
 if (kind === 'z2e' || kind === 'zh2en' || kind === 'spell') return 'z2e';
 return 'e2z';
 }
 function reviewLimit() { return Math.max(1, Math.min(60, S.settings.dailyReview || 20)); }
 function markMastered(no) {
 const rr = rec(no);
 rr.dir = { e2z: 1, z2e: 1, li: 1 };
 rr.st = 3;
 rr.grad = 0;
 rr.mAt = today();
 rr.due = addD(today(), 7);
 rr.learned = rr.learned || today();
 rr.last = today();
 save();
 }
 function isMastered(no) { const r = peek(no); return !!(r && r.st >= 3 && dirCount(r) === 3 && !r.grad); }
 function isGrad(no) { const r = peek(no); return !!(r && r.grad); }
 function peek(no) { return S.words[no]; }
 function stOf(no) { const r = S.words[no]; return r ? r.st : 0; }

 function statusOf(no) {
 const r = S.words[no];
 if (!r || !r.st) return 'new';
 if (r.grad) return 'grad';
 if (isMastered(no)) return 'mastered';
 if (r.due && r.due <= today()) return 'due';
 if (r.bad >= 2) return 'wrong';
 return 'learning';
 }
 function totalPlays() { const a = S.arcade || {}; return Object.values(a.plays || {}).reduce((x, y) => x + y, 0); }
 function counts() {
 let learned = 0, mastered = 0, learning = 0, wrong = 0, grad = 0;
 for (const w of WS) {
 const r = S.words[w.no];
 if (!r || !r.st) continue;
 learned++;
 if (r.grad) { grad++; continue; }
 if (isMastered(w.no)) mastered++;
 else { learning++; if (r.bad >= 2) wrong++; }
 }
 return { learned, mastered, learning, wrong, grad, unlearned: TOTAL - learned };
 }
 // 待复习：学过、还没三向全通、到期了
 function dueWords(includeSpot) {
 const t = today();
 const out = [];
 for (const w of WS) {
 const r = S.words[w.no];
 if (!r || !r.st || r.grad) continue;
 const done = isMastered(w.no);
 if (!done && r.due && r.due <= t) out.push(w);
 else if (includeSpot && done && r.due && r.due <= t) out.push(w);
 }
 out.sort((a, b) => {
 const ra = S.words[a.no], rb = S.words[b.no];
 return (ra.due < rb.due ? -1 : ra.due > rb.due ? 1 : ra.st - rb.st);
 });
 return out;
 }
 // 抽查：已经会了、还没毕业的词（21 天内的巩固）
 function spotWords() {
 const t = today();
 const out = [];
 for (const w of WS) {
 const r = S.words[w.no];
 if (!r || r.grad || !isMastered(w.no)) continue;
 if (!r.due || r.due <= t) out.push(w);
 }
 return out;
 }
 // 21 天毕业：会了之后连续 21 天没被考倒，就不再出现
 function graduate() {
 let n = 0;
 for (const w of WS) {
 const r = S.words[w.no];
 if (!r || r.grad) continue;
 if (isMastered(w.no) && r.mAt && addD(r.mAt, 21) <= today()) { r.grad = 1; n++; }
 }
 if (n) save();
 return n;
 }
 function newWords(n) {
 const out = [];
 for (const w of WS) { if (stOf(w.no) === 0) { out.push(w); if (out.length >= n) break; } }
 return out;
 }
 // 按词表序号录入「已经学过」的词：1..n 一次性标记为已学
 function markLearnedUpTo(n) {
 n = clamp(Math.floor(n || 0), 0, TOTAL);
 const fresh = WS.filter(w => w.no <= n && stOf(w.no) === 0);
 const per = Math.max(20, Math.ceil(fresh.length / 10)); // 分 10 天排进复习，别一次压垮
 fresh.forEach((w, i) => {
 const r = rec(w.no);
 r.st = Math.max(1, r.st || 0);
 r.due = addD(today(), Math.floor(i / per));
 r.learned = r.learned || today();
 r.ok = r.ok || 0; r.bad = r.bad || 0;
 });
 S.startNo = Math.max(S.startNo || 0, n);
 save();
 return fresh.length;
 }
 function learnedCount() { let n = 0; for (const w of WS) if (stOf(w.no) >= 1) n++; return n; }
 function nextNewWord() { for (const w of WS) if (stOf(w.no) === 0) return w; return null; }

    // 今天学哪几号：家长当天录入的区间优先，否则自动接在下一个没学的词后面
    function todayRange() {
        const p = S.plan;
        if (p && p.date === today() && p.from >= 1 && p.to >= p.from)
            return { from: p.from, to: Math.min(TOTAL, p.to), manual: true };
        const nw = nextNewWord();
        const from = nw ? nw.no : TOTAL;
        const n = Math.max(1, S.settings.dailyNew);
        return { from, to: Math.min(TOTAL, from + n - 1), manual: false };
    }
    function rangeWords(rg) { return WS.filter(w => w.no >= rg.from && w.no <= rg.to); }
    function todayNewWords() {
        const rg = todayRange();
        let list = rangeWords(rg).filter(w => stOf(w.no) === 0);
        if (!list.length) list = newWords(S.settings.dailyNew);
        return list;
    }
    function setPlan(from, to) { S.plan = { date: today(), from, to }; save(); }
    function clearPlan() { S.plan = { date: '', from: 0, to: 0 }; save(); }

 function learnedOfLevel(l) { let n = 0; for (const w of l.list) if (stOf(w.no) >= 1) n++; return n; }
 function currentLevel() {
 for (const l of LEVELS) if (learnedOfLevel(l) < l.list.length) return l.i;
 return NLEV - 1;
 }
 function levelStars(i) { return (S.levels[i] && S.levels[i].stars) || 0; }
 function levelUnlocked(i) {
 const l = LEVELS[i];
 return levelStars(i) > 0 || learnedOfLevel(l) >= Math.ceil(l.list.length * 0.6);
 }

 /* ---------- economy ---------- */
 const LV_XP = [0, 150, 350, 600, 900, 1300, 1800, 2400, 3200];
 const LV_TITLE = ['单词学徒', '词汇新星', '拼写小能手', '记忆探险家', '单词猎人', '词汇领航员', '星海学者', '单词大师', '传奇词王'];
 function lvInfo() {
 let i = LV_XP.length - 1;
 while (i > 0 && S.xp < LV_XP[i]) i--;
 const next = LV_XP[i + 1] || LV_XP[i] + 800;
 return { lv: i + 1, title: LV_TITLE[i] || '单词大师', cur: S.xp - LV_XP[i], need: next - LV_XP[i] };
 }
 function award(n, reason) {
 n = Math.max(0, Math.round(n));
 if (!n) return;
 S.stars += n; S.xp += n; S.stats.earned += n; day().stars += n;
 saveSoon();
 }
 function gainText(n) { return '+' + n; }

 // 答对：通过一个方向（英→中 / 中→英 / 听音→中），三个方向都过 = 会了
 function passWord(no, kind) {
 const r = rec(no);
 r.dir[kindDir(kind || 'en2zh')] = 1;
 r.st = Math.min(3, Math.max(1, r.st + 1));
 const off = r.st === 1 ? 1 : r.st === 2 ? 3 : 7;
 r.due = addD(today(), off);
 r.last = today();
 if (dirCount(r) === 3) { r.st = 3; if (!r.mAt) r.mAt = today(); }
 }
 // 答错：这个方向清零，明天再来；会了之后又答错，21 天重新计时
 function failWord(no, kind) {
 const r = rec(no);
 r.bad++;
 r.dir[kindDir(kind || 'en2zh')] = 0;
 r.st = Math.max(1, r.st - 1);
 r.due = addD(today(), 1);
 r.last = today();
 r.mAt = '';
 }
 function learnWord(no) {
 const r = rec(no);
 if (r.st === 0) {
 r.st = 1; r.learned = today(); r.due = addD(today(), 1); r.last = today();
 day().learn++;
 }
 }

 /* ---------- sounds ---------- */
 let AC = null;
 function ac() {
 if (!S.settings.sfx) return null;
 try {
 if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
 if (AC.state === 'suspended') AC.resume();
 return AC;
 } catch (e) { return null; }
 }
 function tone(f, dur, type, vol, delay) {
 const a = ac(); if (!a) return;
 try {
 const o = a.createOscillator(), g = a.createGain();
 o.type = type || 'sine'; o.frequency.value = f;
 o.connect(g); g.connect(a.destination);
 const t = a.currentTime + (delay || 0);
 g.gain.setValueAtTime(0.0001, t);
 g.gain.linearRampToValueAtTime(vol || 0.05, t + 0.012);
 g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
 o.start(t); o.stop(t + dur + 0.03);
 } catch (e) { }
 }
 const sfxOk = () => { tone(660, 0.11, 'sine', 0.05); tone(990, 0.16, 'sine', 0.045, 0.07); };
 const sfxBad = () => { tone(200, 0.18, 'sawtooth', 0.028); tone(150, 0.22, 'sawtooth', 0.025, 0.06); };
 const sfxStar = () => { tone(1250, 0.09, 'triangle', 0.035); tone(1660, 0.12, 'triangle', 0.03, 0.06); };
 const sfxChest = () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.045, i * 0.09)); };
 const sfxLevel = () => { [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, 0.34, 'sine', 0.04, i * 0.07)); };

 /* ---------- TTS ---------- */
 let VOICE = null;
 function loadVoices() {
 if (!('speechSynthesis' in window)) return;
 const vs = speechSynthesis.getVoices() || [];
 VOICE = vs.find(v => /^en/i.test(v.lang) && /Samantha|Aria|Zira|Jenny|Google US English|Microsoft/i.test(v.name)) || vs.find(v => /^en/i.test(v.lang)) || null;
 }
 if ('speechSynthesis' in window) {
 loadVoices();
 try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) { }
 }
 function speak(text) {
 if (!S.settings.tts) return;
 if (!('speechSynthesis' in window)) { toast('这台电脑没有语音引擎，先看音标吧'); return; }
 try {
 speechSynthesis.cancel();
 const clean = String(text).replace(/\(.*?\)/g, ' ').replace(/\s+/g, ' ').trim();
 const u = new SpeechSynthesisUtterance(clean);
 u.lang = 'en-US'; u.rate = S.settings.rate || 0.9;
 if (VOICE) u.voice = VOICE;
 speechSynthesis.speak(u);
 } catch (e) { }
 }

 /* ---------- fx ---------- */
 function burst(x, y, n, emoji) {
 const layer = $('#fx');
 n = n || 8;
 for (let i = 0; i < n; i++) {
 const s = document.createElement('div');
 s.className = 'fstar';
 s.textContent = Math.random() < 0.22 ? '✦' : '★';
 s.style.left = x + 'px'; s.style.top = y + 'px';
 s.style.setProperty('--dx', (Math.random() * 190 - 95) + 'px');
 s.style.setProperty('--dy', (-60 - Math.random() * 110) + 'px');
 s.style.setProperty('--rot', (Math.random() * 240 - 120) + 'deg');
 s.style.fontSize = (14 + Math.random() * 14) + 'px';
 layer.appendChild(s);
 setTimeout(() => s.remove(), 950);
 }
 }
 function confetti(x, y) {
 const layer = $('#fx');
 const cols = ['#FF7A45', '#FFC53D', '#14B88A', '#3D7BFF', '#FF6FA5', '#8B5CF6'];
 for (let i = 0; i < 26; i++) {
 const d = document.createElement('div');
 d.className = 'confetti';
 d.style.left = (x + Math.random() * 80 - 40) + 'px';
 d.style.top = y + 'px';
 d.style.background = cols[i % cols.length];
 d.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
 d.style.animationDelay = (Math.random() * 0.12) + 's';
 layer.appendChild(d);
 setTimeout(() => d.remove(), 1100);
 }
 }
 function toast(msg, ms) {
 const w = $('#toasts');
 const d = document.createElement('div');
 d.className = 'toast'; d.textContent = msg;
 w.appendChild(d);
 setTimeout(() => { d.style.transition = 'opacity .25s, transform .25s'; d.style.opacity = '0'; d.style.transform = 'translateY(8px)'; setTimeout(() => d.remove(), 280); }, ms || 2300);
 }

 /* ---------- mascot ---------- */
 function mascot(size, mood) {
 size = size || 100;
 const m = mood || 'happy';
 const ink = '#1F1B16';
 const mouth = m === 'sad' ? `<path d="M47 73 Q60 64 73 73" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`
 : m === 'wow' ? `<ellipse cx="60" cy="73" rx="6.4" ry="7.4" fill="${ink}"/>`
 : m === 'love' ? `<path d="M48 71 Q60 83 72 71" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M54 76 q6 7 12 0" stroke="#C2410C" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
 : `<path d="M48 71 Q60 80 72 71" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const eyes = m === 'sad'
 ? `<path d="M41 58 q5 -5 10 0" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M69 58 q5 -5 10 0" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
 : `<ellipse cx="47.5" cy="57" rx="3.4" ry="4.4" fill="${ink}"/><ellipse cx="72.5" cy="57" rx="3.4" ry="4.4" fill="${ink}"/>`;
 return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
 <path d="M60 12 L74.4 39.6 L105.6 44.4 L83 66.6 L88.4 96.8 L60 82.4 L31.6 96.8 L37 66.6 L14.4 44.4 L45.6 39.6 Z"
 fill="#FBF3E4" stroke="#C2410C" stroke-width="2.4" stroke-linejoin="round"/>
 ${eyes}
 ${mouth}
 </svg>`;
 }


 /* ---------- greeting ---------- */
 function greet() {
 const h = new Date().getHours();
 if (h < 6) return '夜深了，小队长';
 if (h < 11) return '早上好，小队长';
 if (h < 14) return '中午好，小队长';
 if (h < 18) return '下午好，小队长';
 return '晚上好，小队长';
 }

 /* ---------- top / sidebar ---------- */
 function renderTop() {
 const c = counts();
 const due = dueWords(false).length;
 const lv = lvInfo();
 $('#starNum').textContent = S.stars;
 $('#streakNum').textContent = S.streak.cur;
 $('#streakChip').title = '最长连击 ' + S.streak.best + ' 天';
 $('#lvTitle').textContent = lv.title;
 $('#lvNum').textContent = 'Lv.' + lv.lv;
 $('#xpFill').style.width = clamp(Math.round(lv.cur / lv.need * 100), 0, 100) + '%';
 $('#xpTxt').textContent = lv.cur + ' / ' + lv.need + ' 经验';
 $('#sideMascot').innerHTML = mascot(92, S.streak.cur >= 3 ? 'love' : 'happy');
 $('#soundBtn').innerHTML = I(S.settings.sfx ? 'volume' : 'mute');
 $('#soundBtn').title = S.settings.sfx ? '关闭音效与发音' : '打开音效与发音';
 const br = $('#badgeReview');
 if (br) { br.textContent = due > 99 ? '99+' : due; br.classList.toggle('zero', due === 0); }
 document.title = due > 0 ? `WordQuest 1604 · ${due} 词待复习` : 'WordQuest 1604';
 void c;
 }

 /* ---------- page: today ---------- */
 function renderToday() {
 const d = day(), c = counts(), due = dueWords(false).length;
 const planList = todayNewWords();
        const goalN = planList.length || S.settings.dailyNew, goalR = S.settings.dailyReview;
        const rg = todayRange();
 const doneN = Math.min(d.learn, goalN), doneR = Math.min(d.review, goalR);
 const pct = clamp(Math.round((doneN + doneR) / Math.max(1, goalN + goalR) * 100), 0, 100);
 const qs = quests();
 const qDoneN = qs.filter(q => q.done && !q.noop).length;
 const needN = qs.filter(q => !q.noop).length;
 const allDone = needN > 0 && qDoneN >= needN;
 const learnedToday = d.learn, reviewedToday = d.review;
 const acc = (d.correct + d.wrong) ? Math.round(d.correct / (d.correct + d.wrong) * 100) : 0;

 const stats = [
 { n: c.mastered, unit: ' / ' + TOTAL, lab: '已掌握' },
 { n: due, unit: '', lab: '今天待复习' },
 { n: learnedToday, unit: '', lab: '今日学新词 · 正确率 ' + acc + '%' },
 { n: S.stars, unit: '', lab: '星星余额' },
 ];

 const week = last7();
 const wkData = week.map(ds => {
 const dd = S.days[ds] || { learn: 0, review: 0 };
 return { ds, n: (dd.learn || 0) + (dd.review || 0) };
 });
 const wkMax = Math.max(1, ...wkData.map(x => x.n));
 const wkTotal = wkData.reduce((a, x) => a + x.n, 0);
 const WK = ['日', '一', '二', '三', '四', '五', '六'];
 const wkHtml = wkData.map(x => {
 const dt = new Date(dayOf(x.ds));
 const isT = x.ds === today();
 const h = x.n ? Math.max(10, Math.round(x.n / wkMax * 88)) : 6;
 return `<div class="wb"><div class="b ${x.n ? 'on' : ''} ${isT ? 'today' : ''}" style="height:${h}px">${x.n ? `<span>${x.n}</span>` : ''}</div><div class="d ${isT ? 'today' : ''}">${WK[dt.getUTCDay()]}</div></div>`;
 }).join('');

 const dueList = dueWords(false).slice(0, 5);
 const dueHtml = dueList.length ? dueList.map(w => {
 const r = S.words[w.no];
 const late = diffD(today(), r.due);
 return `<div class="due-item" data-no="${w.no}"><b>${esc(w.w)}</b><span class="ph">${esc(w.ph)}</span><span class="pill ${late > 0 ? 'orange' : 'blue'}">${late > 0 ? '晚了 ' + late + ' 天' : '今天'}</span></div>`;
 }).join('') : `<div class="empty"><span class="e-ic">${I("inbox")}</span>今天没有到期的词，去学几个新的吧</div>`;

 const feed = S.rewards.slice(0, 5);
 const feedHtml = feed.length ? feed.map(r => `<div class="feed-item"><div class="fi">${I(r.icon || 'gift')}</div><div class="ft"><b>${esc(r.name)}</b><span>${r.at || ''}</span></div>${r.stars ? `<div class="fs">+${r.stars} 星</div>` : ''}</div>`).join('')
 : `<div class="empty"><span class="e-ic">${I("spark")}</span>还没有奖励，拿个满分试试</div>`;

 const qHtml = qs.map(q => {
 const pc = q.noop ? 0 : (q.goal ? clamp(q.cur / q.goal * 100, 0, 100) : 100);
 const act = q.noop ? `<span class="pill gray">无到期词</span>`
 : q.done && !q.claimed ? `<button class="btn sm primary" data-claim="${q.k}">领取 +5 星</button>`
 : q.claimed ? `<span class="pill green">已领取</span>`
 : `<span class="pill">${q.cur}/${q.goal}</span>`;
 return `<div class="quest ${q.done ? 'done' : ''} ${q.noop ? 'noop' : ''}">
 <div class="qi">${I(q.ic)}</div>
 <div class="qt"><b>${q.n}</b>
 <div class="bar"><i style="width:${pc}%"></i></div>
 <div class="sub"><span>${q.noop ? '今天没有要复习的' : q.cur + ' / ' + q.goal}</span>${q.done && !q.noop ? '<span style="color:var(--gr);font-weight:500">完成</span>' : ''}</div>
 </div>
 <div class="act">${act}</div>
 </div>`;
 }).join('');

 const wd = '日一二三四五六'[new Date(dayOf(today())).getUTCDay()];
 $('#todayBody').innerHTML = `
 <div class="hero">
 <div class="hero-left">
 <div class="hero-date">${today()} · 星期${wd}</div>
 <h2>今天 <em>${goalN}</em> 个新词${due ? `，还有 <em>${due}</em> 个要复习` : ''}</h2>
          <div class="hero-range">${I('book', 'sm')}<span>#${rg.from} – #${rg.to}</span><i>${rg.manual ? '家长定的' : '自动接续'}</i></div>
 <div class="mommsg"><span>${esc(S.settings.momMsg)}</span></div>
 <div class="hero-actions">
 ${due ? `<button class="btn primary" id="btnGo">${I("repeat")}开始复习 · ${Math.min(due, reviewLimit())} 词</button>` : `<button class="btn primary" id="btnGo">${I("play")}开始今日学习</button>`}
 ${due ? `<button class="btn ghost" id="btnAlt">${I("book")}学新词</button>` : `<button class="btn ghost" id="btnAlt">${I("repeat")}去复习</button>`}
 </div>
 </div>
 <div class="hero-right">
 <div class="hero-fig">
 <div class="n">${pct}<small>%</small></div>
 <div class="l">今日完成 <b>${Math.min(doneN, goalN)}</b> / ${goalN}</div>
 <div class="bar"><i style="width:${pct}%"></i></div>
 </div>
 </div>
 </div>

 <div class="stats">
 ${stats.map(s => `<div class="stat"><div><div class="num">${s.n}${s.unit ? `<small>${s.unit}</small>` : ''}</div><div class="lab">${s.lab}</div></div></div>`).join('')}
 </div>

 <div class="arc-strip" id="arcStrip">
 <div class="as-l"><b>${I("gamepad")}换换脑子：小游戏</b><span>狙击 · 泡泡 · 拼词 · 流星 · 跟读，玩一局也能拿星</span></div>
 <div class="as-games">${AR_GAMES.map(g => `<span class="as-g" data-g="${g.k}" title="${g.n}">${I(g.ic)}</span>`).join('')}</div>
 <button class="btn ghost sm" id="btnArcade">打开游戏厅</button>
 </div>

 <div class="grid2">
 <div class="card pad">
 <div class="card-head"><h3>今日任务</h3><span class="tag">完成一项 +5 星</span></div>
 ${qHtml}
 <div class="dbonus ${allDone ? 'on' : ''}">${allDone
 ? (day().bonus ? '今日全勤已到账 +20 星' : '三项达成，全勤 +20 星')
 : `三项全完成再 +20 星（已完成 ${qDoneN}/${needN}）`}</div>
 </div>
 <div class="card pad">
 <div class="card-head"><h3>近 7 天</h3><span class="tag">学过 + 复习</span></div>
 <div class="weekbars">${wkHtml}</div>
 ${wkTotal === 0 ? `<div class="wk-empty">今天开始学，这里会慢慢长出柱子</div>` : ''}
 <div class="divider"></div>
 <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted)">
 <span>今日学了 <b style="color:var(--ink);font-weight:500">${learnedToday}</b> 个，复习 <b style="color:var(--ink);font-weight:500">${reviewedToday}</b> 个</span>
 <span>连击 <b style="color:var(--ink);font-weight:500">${S.streak.cur}</b> 天</span>
 </div>
 </div>
 </div>

 <div class="grid2">
 <div class="card pad">
 <div class="card-head"><h3>接下来要复习</h3><span class="tag">${due} 个到期</span></div>
 <div class="due-list">${dueHtml}</div>
 <button class="btn ghost block" style="margin-top:12px" id="btnDue">查看全部到期单词</button>
 </div>
 <div class="card pad">
 <div class="card-head"><h3>最近收获</h3><span class="tag">星与奖励</span></div>
 <div class="feed">${feedHtml}</div>
 </div>
 </div>
 `;

 const ba = $('#btnArcade'); if (ba) ba.onclick = () => nav('arcade');
 $$('.as-g').forEach(el => el.onclick = () => startGame(el.dataset.g, {}));
 const go = $('#btnGo'), alt = $('#btnAlt');
 if (go) go.onclick = () => { if (due) startReview(dueWords(false).slice(0, reviewLimit()), 'due'); else startLearn(); };
 if (alt) alt.onclick = () => { if (due) startLearn(); else { nav('review'); } };
 const bd = $('#btnDue'); if (bd) bd.onclick = () => nav('review');
 $$('[data-claim]').forEach(b => b.onclick = () => claimQuest(b.dataset.claim));
 $$('.due-item').forEach(el => el.onclick = () => openWord(+el.dataset.no));
 }

 function quests() {
 const d = day(), dueN = dueWords(false).length;
 const revDone = d.review || 0;
 const revGoal = Math.min(S.settings.dailyReview, dueN + revDone);
 const list = [
 { k: 'learn', ic: 'book', n: '学新词', cur: d.learn, goal: todayNewWords().length || S.settings.dailyNew },
 { k: 'review', ic: 'repeat', n: '复习单词', cur: d.review, goal: revGoal },
 { k: 'games', ic: 'gamepad', n: '玩一局小游戏', cur: d.gamePlays || 0, goal: 1 },
 ];
 list.forEach(q => {
 q.noop = q.k === 'review' && dueN === 0 && revDone === 0;
 q.done = q.noop ? true : q.cur >= q.goal;
 q.claimed = !!(S.quests.claimed && S.quests.claimed[q.k]);
 });
 return list;
 }
 function claimQuest(k) {
 const q = quests().find(x => x.k === k);
 if (!q || !q.done || q.claimed || q.noop) return;
 S.quests.claimed[k] = true;
 award(5, '任务奖励');
 S.rewards.unshift({ type: 'quest', icon: '', name: '今日任务 · ' + q.n, at: today(), stars: 5 });
 sfxStar();
 save(); renderTop(); renderToday();
 toast('任务完成 +5 星');
 checkDailyBonus();
 checkBadges();
 }

 // 今日三项任务全部完成 额外全勤奖 +20（一天只发一次）
 function checkDailyBonus() {
 const d = day();
 if (d.bonus) return;
 const qs = quests().filter(q => !q.noop);
 if (!qs.length || qs.some(q => !q.done)) return;
 d.bonus = 1;
 award(20, 'daily-bonus');
 S.rewards.unshift({ type: 'bonus', icon: '', name: '今日全勤奖', at: today(), stars: 20 });
 save();
 if (typeof sfxChest === 'function') sfxChest();
 if (typeof confetti === 'function') confetti(window.innerWidth / 2, 170);
 toast('三项全完成，全勤 +20 星', 3200);
 }

 /* ---------- page: map ---------- */
 function renderMap() {
 const c = counts(), cur = currentLevel();
 const pct = Math.round(c.mastered / TOTAL * 100);
 const head = `<div class="map-head">
 <div class="mh-ic"></div>
 <div class="grow">
 <h2>冒险地图</h2>
 <p>已掌握 <b>${c.mastered}</b> / ${TOTAL} 词 · 当前第 ${cur + 1} 关 · 学过 ${c.learned} 词</p>
 <div class="overall"><i style="width:${pct}%"></i></div>
 </div>
 <button class="btn primary" id="btnContinue">继续学习 </button>
 </div>`;

 const chHtml = CHAPTERS.map(ch => {
 const from = ch.levels[0].from, to = ch.levels[ch.levels.length - 1].to;
 const learned = ch.levels.reduce((n, l) => n + learnedOfLevel(l), 0);
 const size = ch.levels.reduce((n, l) => n + l.list.length, 0);
 const lvHtml = ch.levels.map(l => {
 const lr = learnedOfLevel(l), sz = l.list.length, p = Math.round(lr / sz * 100);
 const stars = levelStars(l.i), unlocked = levelUnlocked(l.i);
 const isCur = l.i === cur;
 const done = lr >= sz;
 return `<button class="level ${done ? 'done' : ''} ${isCur ? 'current' : ''}" data-lv="${l.i}">
 ${isCur ? '<span class="dotnow"></span>' : ''}
 <div class="lv-node" style="background:conic-gradient(var(--gr) ${p * 3.6}deg,#F2E6D4 0)">
 <b>${l.i + 1}</b>
 </div>
 <div class="lv-name">第 ${l.i + 1} 站</div>
 <div class="stars">${[1, 2, 3].map(n => `<span class="${stars >= n ? 'on' : ''}">★</span>`).join('')}</div>
 <div class="prog">${lr}/${sz} 词${unlocked ? ' · ' : ''}</div>
 </button>`;
 }).join('');
 return `<div class="chapter">
 <div class="chapter-head">
 <div class="ci" style="background:${ch.bg};color:${ch.c}">${ch.ic}</div>
 <div><b>${ch.n}</b><div class="rng">第 ${ch.levels[0].i + 1}–${ch.levels[4].i + 1} 站 · 词 ${from}–${to}</div></div>
 <div class="cp"><b>${learned}</b> / ${size} 学过</div>
 </div>
 <div class="levels">${lvHtml}</div>
 </div>`;
 }).join('');

 $('#mapBody').innerHTML = head + chHtml;
 const bc = $('#btnContinue'); if (bc) bc.onclick = () => startLearnFromLevel(cur);
 $$('.level').forEach(el => el.onclick = () => openLevel(+el.dataset.lv));
 }

 function openLevel(i) {
 const l = LEVELS[i], lr = learnedOfLevel(l), sz = l.list.length;
 const ch = CHAPTERS[Math.floor(i / 5)];
 const best = (S.levels[i] && S.levels[i].best) || 0;
 const stars = levelStars(i), unlocked = levelUnlocked(i);
 const pct = Math.round(lr / sz * 100);
 openModal(`
 <div class="mHead">
 <div><div style="font-size:11px;letter-spacing:1.4px;color:var(--muted);font-weight:800">${ch.ic} ${ch.n}</div>
 <div style="font-size:22px;font-weight:800;margin-top:2px">第 ${i + 1} 站</div></div>
 <button class="mClose" data-close>${I("close", "sm")}</button>
 </div>
 <div class="mBody">
 <div class="meta-row">
 <span class="pill blue">词 ${l.from}–${l.to}</span>
 <span class="pill ${unlocked ? 'green' : 'gray'}">${unlocked ? '闯关已解锁' : '学过 60% 解锁闯关'}</span>
 <span class="pill yellow">${[1, 2, 3].map(n => stars >= n ? '★' : '☆').join('')} ${stars ? '' : '未闯关'}</span>
 </div>
 <div class="dsec"><h4>本关进度</h4>
 <div style="display:flex;align-items:center;gap:10px"><div class="overall" style="flex:1;max-width:none;margin:0"><i style="width:${pct}%"></i></div><b style="font-size:13px">${lr}/${sz}</b></div>
 </div>
 <div class="dsec"><h4>最好成绩</h4><p>${best ? best + ' 分' : '还没闯过关'} ${best === 100 ? '· 满分！' : ''}</p></div>
 <div class="dsec"><h4>本关单词（前 8 个）</h4><p style="color:var(--ink2);font-size:12.5px;line-height:1.8">${l.list.slice(0, 8).map(w => esc(w.w)).join(' · ')} …</p></div>
 </div>
 <div class="mfoot">
 <button class="btn ghost" data-close>关闭</button>
 <button class="btn ghost" id="lvWords">看这一关的词</button>
 <button class="btn primary" id="lvGo">学这一关</button>
 <button class="btn ${unlocked ? 'blue' : 'ghost'}" id="lvPlay" ${unlocked ? '' : 'disabled'}>去闯关</button>
 </div>`);
 $('#lvGo').onclick = () => { closeModal(); startLearnFromLevel(i); };
 $('#lvPlay').onclick = () => { closeModal(); startChallenge(i); };
 $('#lvWords').onclick = () => { closeModal(); WQ.level = String(i); WQ.limit = 120; nav('words'); };
 }

 /* ---------- page: review ---------- */
 function renderReview() {
 const t = today();
 const b1 = [], b2 = [], b3 = [], spot = [];
 for (const w of WS) {
 const r = S.words[w.no]; if (!r || !r.st || r.grad) continue;
 if (r.due > t) continue;
 if (isMastered(w.no)) spot.push(w);
 else if (r.st === 1) b1.push(w); else if (r.st === 2) b2.push(w); else b3.push(w);
 }
 const all = b1.concat(b2, b3);
 const wrong = WS.filter(w => { const r = S.words[w.no]; return r && r.bad >= 2 && !r.grad && !isMastered(w.no); }).sort((a, b) => S.words[b.no].bad - S.words[a.no].bad);
 const total = all.length;

 const buckets = [
 { ic: 'calendar', n: total + spot.length, l: '今天要复习', h: '到期的词 + 该抽查的会了的词', cls: total + spot.length ? 'hot' : '' },
 { ic: '1', n: b1.length, l: 'D+1 初见', h: '昨天刚学，今天趁热' },
 { ic: '3', n: b2.length, l: 'D+3 巩固', h: '还没三向全通' },
 { ic: '7', n: b3.length, l: 'D+7 长期', h: '一周没出错就快会了' },
 ];
 const bHtml = buckets.map(b => `<div class="bucket ${b.cls || ''}"><div class="bk-n">${b.n}</div><div class="bk-l">${b.l}</div><div class="bk-h">${b.h}</div></div>`).join('');

 const list = all.slice(0, 60);
 const listHtml = list.length ? list.map(w => {
 const r = S.words[w.no];
 return `<div class="wrow" data-no="${w.no}"><b>${esc(w.w)}</b><span class="ph">${esc(w.ph)}</span><span class="pill ${r.st === 1 ? 'orange' : r.st === 2 ? 'blue' : 'green'}">D+${r.st === 1 ? 1 : r.st === 2 ? 3 : 7}</span></div>`;
 }).join('') : `<div class="empty"><span class="e-ic">${I("clock")}</span>今天没有到期的单词，休息一下，或者去学新词</div>`;

 const wrongHtml = wrong.length ? wrong.slice(0, 40).map(w => `<div class="wrow" data-no="${w.no}"><b>${esc(w.w)}</b><span class="ph">${esc(w.ph)}</span><span class="pill pink">错 ${S.words[w.no].bad} 次</span></div>`).join('') : `<div class="empty"><span class="e-ic"></span>暂时没有易错词，保持住</div>`;

 $('#reviewBody').innerHTML = `
 <div class="review-top">${bHtml}</div>
 <div class="review-cta">
 <div class="rt"><b>${total ? '开始一轮复习' : '今天的复习已经清空'}</b>
 <p>${total ? `共 ${total} 个到期词，按 1 · 3 · 7 天的节奏过一遍` : '到期队列是空的，明天再来'}</p></div>
 ${spot.length ? `<button class="btn ghost" id="btnCheck">抽查会了的词 (${spot.length})</button>` : ''}
 ${wrong.length ? `<button class="btn ghost" id="btnWrong">错词专项 (${wrong.length})</button>` : ''}
 ${total ? `<button class="btn ghost" id="btnGameRev"> 用游戏复习</button>` : ''}
 <button class="btn primary" id="btnReview" ${total ? '' : 'disabled'}> 开始复习${total ? ' · ' + Math.min(total, reviewLimit()) + ' 词' : ''}</button>
 </div>

 <div class="section-title">到期清单 <span>${total} 个词 · 点击可查看详情</span></div>
 <div class="card pad"><div class="wlist">${listHtml}</div>${all.length > 60 ? `<div class="small muted" style="margin-top:10px">只显示了前 60 个，开始复习会按家长设置的每日复习量出题。</div>` : ''}</div>

 <div class="section-title">错词本 <span>答错 2 次以上</span></div>
 <div class="card pad"><div class="wlist">${wrongHtml}</div></div>
 `;
 const br = $('#btnReview'); if (br) br.onclick = () => startReview(all.slice(0, reviewLimit()), 'due');
 const bc = $('#btnCheck'); if (bc) bc.onclick = () => startReview(spot.slice(0, reviewLimit()), 'check');
 const bw = $('#btnWrong'); if (bw) bw.onclick = () => startReview(wrong.slice(0, reviewLimit()), 'wrong');
 const bg = $('#btnGameRev'); if (bg) bg.onclick = () => chooseGameForReview();
 $$('.wrow').forEach(el => el.onclick = () => openWord(+el.dataset.no));
 }

 /* ---------- page: words ---------- */
 function renderWords() {
 const c = counts();
 const m1 = c.mastered / TOTAL * 100, m2 = c.learning / TOTAL * 100;
 $('#wordMeta').innerHTML = `
 <span>共 <b>${TOTAL}</b> 个词</span>
 <span class="pill green">已掌握 ${c.mastered}</span>
 <span class="pill blue">学习中 ${c.learning}</span>
 <span class="pill gray">未学 ${c.unlearned}</span>
 <span class="pill gray">已毕业 ${c.grad}</span>
 <div class="mbar"><i class="m1" style="width:${m1}%"></i><i class="m2" style="width:${m2}%"></i><i class="m3" style="flex:1"></i></div>
 <span class="mpct">掌握 ${Math.round(m1)}%</span>
 `;
 const list = filteredWords();
 const shown = list.slice(0, WQ.limit);
 $('#wordCount').textContent = `显示 ${shown.length} / ${list.length}`;
 $('#wordGrid').innerHTML = shown.length ? shown.map(w => {
 const s = statusOf(w.no);
 const r = S.words[w.no]; const dc = dirCount(r);
 const mark = r && r.grad ? '毕业' : dc >= 3 ? '会了' : (r && r.st ? dc + '/3' : '');
 return `<div class="wcard" data-s="${s}" data-no="${w.no}" role="button" tabindex="0">
 <span class="sd"></span>
 ${mark ? `<span class="wd ${dc >= 3 ? 'on' : ''}">${mark}</span>` : ''}
 <div class="ww">${esc(w.w)}</div>
 <div class="wp">${esc(w.ph)}</div>
 <div class="wg">${esc(w.g[0])}</div>
 <span class="qm" data-master="${w.no}">✓ 标记已会</span>
 </div>`;
 }).join('') : `<div class="empty" style="grid-column:1/-1"><span class="e-ic">${I("search")}</span>没找到匹配的单词，换个关键词试试</div>`;
 $('#btnMore').style.display = list.length > shown.length ? '' : 'none';
 }
 function filteredWords() {
 const q = WQ.q.trim();
 const ql = q.toLowerCase();
 const lv = WQ.level === 'all' ? null : LEVELS[+WQ.level];
 return WS.filter(w => {
 if (lv && (w.no < lv.from || w.no > lv.to)) return false;
 if (WQ.status !== 'all') {
 if (WQ.status === 'wrong') {
 const r = S.words[w.no];
 if (!(r && r.bad >= 2 && !r.grad && !isMastered(w.no))) return false;
 } else if (statusOf(w.no) !== WQ.status) return false;
 }
 if (q) {
 if (!(w.w.toLowerCase().includes(ql) || w.g.join(' ').includes(q))) return false;
 }
 return true;
 });
 }

 /* ---------- page: rewards ---------- */
 function renderRewards() {
 const next = SHOP.map(c => shopItem(c.k)).filter(c => c.p > S.stars).sort((a, b) => a.p - b.p)[0];
 const wallet = `<div class="wallet">
 <div class="wbig"><div class="s"></div><div><div class="n">${S.stars}</div><div class="t">星星余额</div></div></div>
 <div class="wnext">${next ? `再攒 <b>${next.p - S.stars}</b> 颗星，就能换「${esc(next.n)}」<br>答对一题加 1 星，完成一轮学习或复习再加 3 星。满分、徽章和每日任务会另外加星。` : '所有奖励都换得起啦，挑一个最想要的吧！'}</div>
 </div>`;

 const shopCard = raw => {
 const c = shopItem(raw.k);
 const ok = S.stars >= c.p;
 return `<div class="shopcard ${ok ? 'afford' : ''}">
 <div class="sn">${esc(c.n)}</div>
 <div class="sd">${esc(c.d)}</div>
 <div class="sf"><div class="price">${c.p} <small>星</small></div>
 <button class="btn sm ${ok ? 'primary' : 'ghost'}" data-buy="${c.k}" ${ok ? '' : 'disabled'}>${ok ? '兑换' : '星星不够'}</button></div>
 </div>`;
 };
 const SHOP_GROUPS = [['陪伴', '陪伴时光'], ['吃的', '好吃的'], ['特权', '想多玩一会'], ['出门', '出门走走'], ['惊喜', '惊喜']];
 const shop = SHOP_GROUPS.map(([g, label]) => {
 const items = SHOP.filter(x => x.c === g);
 if (!items.length) return '';
 return `<div class="sg-h">${label}</div><div class="shop">${items.map(shopCard).join('')}</div>`;
 }).join('');

 const walletCoupons = S.coupons;
 const coupons = walletCoupons.length ? walletCoupons.map(c => {
 const item = shopItem(c.key);
 if (!item.n || item.n === c.key) { item.n = c.name; }
 return `<div class="ticket ${c.used ? 'used' : ''}">
 <div class="ti">${item.ic}</div>
 <div><div class="tn">${esc(item.n)}</div><div class="tc">${c.code} · ${c.at}</div></div>
 <div class="ta">
 ${c.used ? `<span class="pill gray">已兑现</span>` : `<button class="btn sm ghost" data-show="${c.id}">给家长看</button>`}
 </div>
 <span class="stamp">已兑现</span>
 </div>`;
 }).join('') : `<div class="empty" style="grid-column:1/-1"><span class="e-ic">${I("ticket")}</span>券包还是空的，攒够星星去兑换第一张吧</div>`;

 const log = S.rewards.slice(0, 12);
 const logHtml = log.length ? log.map(r => `<div class="feed-item"><div class="fi">${I(r.icon || 'gift')}</div><div class="ft"><b>${esc(r.name)}</b><span>${r.at || ''}</span></div>${r.stars ? `<div class="fs">+${r.stars} 星</div>` : ''}</div>`).join('') : `<div class="empty"><span class="e-ic">${I("spark")}</span>还没有记录</div>`;

 $('#rewardsBody').innerHTML = wallet
 + `<div class="section-title">奖励小铺 <span>兑换后给家长看，家长输入密码确认才算兑现</span></div>${shop}`
 + `<div class="section-title">我的券包 <span>${walletCoupons.filter(c => !c.used).length} 张待兑现</span></div><div class="coupons">${coupons}</div>`
 + `<div class="section-title">最近收获 <span>满分、进步、徽章、连击</span></div><div class="card pad"><div class="feed">${logHtml}</div></div>`;

 $$('[data-buy]').forEach(b => b.onclick = () => redeem(b.dataset.buy));
 $$('[data-show]').forEach(b => b.onclick = () => showCoupon(b.dataset.show));
 }
 function redeem(k) {
 const c = shopItem(k);
 if (!c || !c.p) return;
 if (S.stars < c.p) { toast(`还差 ${c.p - S.stars} 颗星，再学几个词吧`); return; }
 confirmBox('兑换奖励', `用 <b>${c.p} 颗星</b> 换「${esc(c.n)}」？<br><span class="small muted">兑换后这张券会出现在券包里，拿给家长看。家长输入密码确认后，才算兑现。</span>`, '兑换', () => {
 S.stars -= c.p;
 const code = 'WQ-' + Math.random().toString(36).slice(2, 6).toUpperCase();
 S.coupons.unshift({ id: 'c' + Date.now(), key: c.k, name: c.n, at: today(), used: false, code });
 S.rewards.unshift({ type: 'coupon', icon: c.ic, name: '兑换 · ' + c.n, at: today(), stars: -c.p });
 sfxStar(); save(); renderTop(); renderRewards(); checkBadges();
 toast('兑换成功，券已放进券包');
 setTimeout(() => showCoupon(S.coupons[0].id), 350);
 });
 }
 function showCoupon(id) {
 const c = S.coupons.find(x => x.id === id); if (!c) return;
 const item = shopItem(c.key);
 if (!SHOP.some(x => x.k === c.key)) { item.n = c.name; item.d = item.d || ''; }
 openModal(`
 <div class="mHead"><div style="font-size:11px;letter-spacing:1.4px;color:var(--muted);font-weight:800">奖励券</div><button class="mClose" data-close>${I("close", "sm")}</button></div>
 <div class="mBody">
 <div class="bigcoupon">
 <div class="bc-top">WordQuest 1604 · 奖励券</div>
 <div class="bc-ic">${item.ic}</div>
 <div class="bc-n">${esc(item.n)}</div>
 <div class="bc-d">${esc(item.d)}</div>
 <div class="bc-code">${c.code}</div>
 <div class="bc-foot"><span>获得日期 ${c.at}</span><span>${c.used ? '已兑现' : '待家长确认'}</span></div>
 </div>
 <div class="small muted" style="text-align:center;margin-top:10px">把这张券给家长看。家长输入密码并确认后，这张券才算兑现。</div>
 </div>
 <div class="mfoot">
 <button class="btn ghost" data-close>先收起来</button>
 ${c.used ? '' : `<button class="btn primary" id="btnUse">家长确认已兑现</button>`}
 </div>`);
 const bu = $('#btnUse');
 if (bu) bu.onclick = () => {
 requireParent(() => {
 c.used = true;
 S.rewards.unshift({ type: 'used', icon: '', name: '兑现 · ' + item.n, at: today(), stars: 0 });
 sfxChest(); save(); closeModal(); renderRewards();
 toast('已兑现');
 });
 };
 }

 /* ---------- page: badges ---------- */
 const BADGES = [
 { k: 'first_word', ic: 'spark', n: '初出茅庐', d: '学过第 1 个单词', t: () => counts().learned >= 1 },
 { k: 'ten', ic: 'check', n: '小试牛刀', d: '学过 10 个单词', t: () => counts().learned >= 10 },
 { k: 'hundred', ic: 'chart', n: '百词斩', d: '学过 100 个单词', t: () => counts().learned >= 100 },
 { k: 'five', ic: 'award', n: '半程英雄', d: '学过 800 个单词', t: () => counts().learned >= 800 },
 { k: 'thousand', ic: 'trophy', n: '千词达人', d: '学过 1200 个单词', t: () => counts().learned >= 1200 },
 { k: 'alllearn', ic: 'book', n: '词库通关', d: '学过全部 1604 个单词', t: () => counts().learned >= TOTAL },
 { k: 'allmaster', ic: 'trophy', n: '词库征服者', d: '全部 1604 个词都掌握', t: () => counts().mastered >= TOTAL },
 { k: 'perfect', ic: 'star', n: '满分时刻', d: '第一次小测拿 100 分', t: () => S.stats.perfect >= 1 },
 { k: 'perfect10', ic: 'target', n: '十全十美', d: '累计 10 次 100 分', t: () => S.stats.perfect >= 10 },
 { k: 'streak3', ic: 'flame', n: '三日连击', d: '连续 3 天学习', t: () => S.streak.best >= 3 },
 { k: 'streak7', ic: 'calendar', n: '七日不断', d: '连续 7 天学习', t: () => S.streak.best >= 7 },
 { k: 'streak30', ic: 'award', n: '月度铁人', d: '连续 30 天学习', t: () => S.streak.best >= 30 },
 { k: 'coupon5', ic: 'ticket', n: '兑换达人', d: '兑换过 5 张奖励券', t: () => S.coupons.length >= 5 },
 { k: 'star300', ic: 'star', n: '星星收藏家', d: '累计获得 300 颗星', t: () => S.stats.earned >= 300 },
 { k: 'gamer20', ic: 'gamepad', n: '游戏达人', d: '玩满 20 局小游戏', t: () => totalPlays() >= 20 },
 { k: 'sniper90', ic: 'zap', n: '神枪手', d: '单词狙击拿到 90 分以上', t: () => (arc().best.sniper || 0) >= 90 },
 { k: 'allgames', ic: 'gamepad', n: '全都玩过', d: '五种玩法各玩一次', t: () => Object.keys(arc().plays).filter(k => arc().plays[k] > 0).length >= 5 },
 { k: 'echo30', ic: 'mic', n: '开口 30 次', d: '累计跟读 30 个词', t: () => (arc().echo || 0) >= 30 },
 ];
 function renderBadges() {
 const got = BADGES.filter(b => S.badges[b.k]).length;
 $('#badgesBody').innerHTML = `
 <div class="map-head">
 <div class="mh-ic">${I("award")}</div>
 <div class="grow"><h2>成就徽章</h2><p>已解锁 <b>${got}</b> / ${BADGES.length}</p>
 <div class="overall"><i style="width:${got / BADGES.length * 100}%"></i></div>
 </div>
 </div>
 <div class="section-title">徽章墙 </div>
 <div class="badgegrid">
 ${BADGES.map(b => {
 const on = !!S.badges[b.k];
 return `<div class="bg-card ${on ? 'unlocked' : 'locked'}">
 <div class="bg-emblem">${I(b.ic)}</div>
 <b>${b.n}</b><p>${b.d}</p>
 ${on ? `<div class="bg-date">${S.badges[b.k]} 解锁</div>` : `<div class="bg-date" style="color:var(--muted2)">未解锁</div>`}
 </div>`;
 }).join('')}
 </div>`;
 }
 function checkBadges() {
 let newly = [];
 for (const b of BADGES) {
 if (S.badges[b.k]) continue;
 let ok = false;
 try { ok = b.t(); } catch (e) { ok = false; }
 if (ok) {
 S.badges[b.k] = today();
 S.rewards.unshift({ type: 'badge', icon: b.ic, name: '徽章 · ' + b.n, at: today(), stars: 5 });
 award(5, 'badge');
 newly.push(b);
 }
 }
 if (newly.length) {
 save();
 sfxLevel();
 newly.forEach((b, i) => setTimeout(() => toast(`解锁徽章 ${b.n} +5 星`, 2600), i * 600));
 }
 return newly;
 }

 /* ---------- page: parent ---------- */
 let PARENT_UNLOCKED = false;
 function pinHash(pin) {
 let h = 2166136261;
 const s = 'wq-pin:' + String(pin || '');
 for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
 return (h >>> 0).toString(16);
 }
 function parentPinSet() { return !!(S.settings && S.settings.parentPin); }
 function renderParentLock() {
 const setup = !parentPinSet();
 $('#parentBody').innerHTML = `
 <div class="card pad parent-lock">
 <div class="card-head"><h3>${setup ? '设置家长密码' : '家长中心已锁定'}</h3></div>
 <p class="small" style="line-height:1.8;color:var(--ink2)">${setup
 ? '第一次进入家长中心时，请设置 4 到 8 位数字密码。之后改目标、导入导出、清空进度和确认奖励，都需要这个密码。'
 : '请输入家长密码。孩子可以继续学习和兑换，但不能自己确认奖励、改设置或清空进度。'}</p>
 <div class="field" style="margin-top:14px">
 <div class="fc" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
 <input class="numin" id="pinInput" type="password" inputmode="numeric" maxlength="8" placeholder="家长密码" autocomplete="off">
 ${setup ? `<input class="numin" id="pinAgain" type="password" inputmode="numeric" maxlength="8" placeholder="再输入一次" autocomplete="off">` : ''}
 <button class="btn sm primary" id="btnPin">${setup ? '保存并进入' : '解锁'}</button>
 </div>
 </div>
 </div>`;
 const submit = () => {
 const pin = (($('#pinInput') && $('#pinInput').value) || '').trim();
 if (!/^\d{4,8}$/.test(pin)) return toast('请输入 4 到 8 位数字密码');
 if (setup) {
 const again = (($('#pinAgain') && $('#pinAgain').value) || '').trim();
 if (pin !== again) return toast('两次输入的密码不一致');
 S.settings.parentPin = pinHash(pin);
 save();
 PARENT_UNLOCKED = true;
 renderParent();
 toast('家长密码已保存');
 return;
 }
 if (pinHash(pin) !== S.settings.parentPin) return toast('密码不对');
 PARENT_UNLOCKED = true;
 renderParent();
 };
 $('#btnPin').onclick = submit;
 ['pinInput', 'pinAgain'].forEach(id => {
 const el = $('#' + id);
 if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
 });
 setTimeout(() => { const el = $('#pinInput'); if (el) el.focus(); }, 40);
 }
 function requireParent(onOk) {
 if (PARENT_UNLOCKED && PAGE === 'parent') { onOk(); return; }
 const setup = !parentPinSet();
 openModal(`
 <div class="mHead"><div style="font-size:18px;font-weight:600">${setup ? '请先设置家长密码' : '请家长确认'}</div><button class="mClose" data-close>${I('close', 'sm')}</button></div>
 <div class="mBody">
 <p style="font-size:13px;color:var(--ink2);line-height:1.75">${setup ? '确认奖励前，需要先设置 4 到 8 位家长密码。' : '请输入家长密码后，再确认这张奖励券已经兑现。'}</p>
 <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
 <input class="numin" id="pinModal" type="password" inputmode="numeric" maxlength="8" placeholder="家长密码" autocomplete="off">
 ${setup ? `<input class="numin" id="pinModal2" type="password" inputmode="numeric" maxlength="8" placeholder="再输入一次" autocomplete="off">` : ''}
 </div>
 </div>
 <div class="mfoot"><button class="btn ghost" data-close>取消</button><button class="btn primary" id="pinModalOk">${setup ? '保存并继续' : '确认'}</button></div>`);
 const submit = () => {
 const pin = (($('#pinModal') && $('#pinModal').value) || '').trim();
 if (!/^\d{4,8}$/.test(pin)) return toast('请输入 4 到 8 位数字密码');
 if (setup) {
 const again = (($('#pinModal2') && $('#pinModal2').value) || '').trim();
 if (pin !== again) return toast('两次输入的密码不一致');
 S.settings.parentPin = pinHash(pin);
 save();
 } else if (pinHash(pin) !== S.settings.parentPin) return toast('密码不对');
 if (PAGE === 'parent') PARENT_UNLOCKED = true;
 closeModal();
 onOk();
 };
 $('#pinModalOk').onclick = submit;
 setTimeout(() => { const el = $('#pinModal'); if (el) el.focus(); }, 40);
 }
 function renderParent() {
 if (!PARENT_UNLOCKED) { renderParentLock(); return; }
 const c = counts(), d = day();
 const lc = learnedCount(), nw = nextNewWord();
        const rg = todayRange(), planList = todayNewWords();
 const week = last7().map(ds => { const x = S.days[ds] || {}; return { ds, l: x.learn || 0, r: x.review || 0, c: x.correct || 0, w: x.wrong || 0 }; });
 const wl = week.reduce((n, x) => n + x.l, 0), wr = week.reduce((n, x) => n + x.r, 0);
 const wc = week.reduce((n, x) => n + x.c, 0), ww = week.reduce((n, x) => n + x.w, 0);
 const acc = (wc + ww) ? Math.round(wc / (wc + ww) * 100) : 0;
 const seg = (opts, val, act) => opts.map(o => `<button class="${+val === o ? 'on' : ''}" data-${act}="${o}">${o}</button>`).join('');

 $('#parentBody').innerHTML = `
 <div class="parent-grid">
 <div class="card pad">
 <div class="card-head"><h3> 今天</h3><span class="tag">${today()}</span></div>
 <div class="kv"><span>学新词</span><b>${d.learn} 个</b></div>
 <div class="kv"><span>复习单词</span><b>${d.review} 个</b></div>
 <div class="kv"><span>答对 / 答错</span><b>${d.correct} / ${d.wrong}</b></div>
 <div class="kv"><span>今日获得星星</span><b>${d.stars} </b></div>
 <div class="kv"><span>连续学习</span><b>${S.streak.cur} 天（最长 ${S.streak.best} 天）</b></div>
 </div>
 <div class="card pad">
 <div class="card-head"><h3> 最近 7 天</h3><span class="tag">学习与正确率</span></div>
 <div class="kv"><span>学新词</span><b>${wl} 个</b></div>
 <div class="kv"><span>复习</span><b>${wr} 个</b></div>
 <div class="kv"><span>正确率</span><b>${acc}%</b></div>
 <div class="kv"><span>三向全通（会了）</span><b>${c.mastered} / ${TOTAL}</b></div>
 <div class="kv"><span>已毕业（21 天无错）</span><b>${c.grad}</b></div>
 <div class="kv"><span>完成小测</span><b>${S.stats.sessions} 次</b></div>
 </div>
 </div>

        <div class="section-title">${I('inbox', 'sm')} 初始化 <span>第一次用的时候填一次</span></div>
        <div class="card pad">
          <div class="field"><div><div class="fl">开始背之前，已经学到第几号</div><div class="fd">词表序号 1–1604。填了以后这些词算「已学」并排进 1·3·7 复习；以后每天用下面那张卡</div></div>
            <div class="fc" style="display:flex;gap:8px;align-items:center">
              <input class="numin" id="inpStart" type="number" min="1" max="1604" placeholder="例如 120" value="${S.startNo || ''}">
              <button class="btn sm primary" id="btnStart">录入</button>
            </div>
          </div>
          <div class="kv"><span>已录入</span><b>${lc} / ${TOTAL} 个</b></div>
          <div class="kv"><span>下一个没学的词</span><b>${nw ? '#' + nw.no + ' ' + esc(nw.w) : '全部学完了'}</b></div>
        </div>

        <div class="section-title">${I('calendar', 'sm')} 今天学哪几号 <span>每天填一次</span></div>
        <div class="card pad">
          <div class="field"><div><div class="fl">开始序号 → 截止序号</div><div class="fd">比如 201 到 220，今天这 20 个就当作新词；留空则自动接在下一个没学的词后面</div></div>
            <div class="fc" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <input class="numin" id="inpFrom" type="number" min="1" max="1604" placeholder="开始" value="${rg.manual ? rg.from : ''}">
              <span class="muted">→</span>
              <input class="numin" id="inpTo" type="number" min="1" max="1604" placeholder="截止" value="${rg.manual ? rg.to : ''}">
              <button class="btn sm primary" id="btnPlan">应用</button>
              <button class="btn sm ghost" id="btnPlanAuto">回到自动</button>
            </div>
          </div>
          <div class="kv"><span>今天的新词</span><b>${'#' + rg.from + ' – #' + rg.to} · ${planList.length} 个 · ${rg.manual ? '家长定的' : '自动接续'}</b></div>
          <div class="kv"><span>今天到期复习</span><b>${dueWords(false).length} 个</b></div>
          <div class="small muted" style="margin-top:6px">范围只决定“今天学哪些新词”；复习仍然按 1·3·7 自动排。录入已学的词会按每天约 ${S.settings.dailyReview} 个分批进复习队列。</div>
        </div>

 <div class="section-title"> 每日目标 </div>
 <div class="card pad">
 <div class="field"><div><div class="fl">每天学多少个新词</div><div class="fd">默认 20 个，大约 8–12 分钟</div></div>
 <div class="fc seg">${seg([10, 20, 30, 40], S.settings.dailyNew, 'new')}</div></div>
 <div class="field"><div><div class="fl">每天复习多少个</div><div class="fd">按到期数量自动调整</div></div>
 <div class="fc seg">${seg([20, 40, 60], S.settings.dailyReview, 'rev')}</div></div>
 <div class="field"><div><div class="fl">发音语速</div><div class="fd">跟读时可以调慢</div></div>
 <div class="fc seg">${[0.75, 0.9, 1].map(v => `<button class="${+S.settings.rate === v ? 'on' : ''}" data-rate="${v}">${v === 1 ? '正常' : v === 0.9 ? '稍慢' : '很慢'}</button>`).join('')}</div></div>
 </div>

 <div class="section-title"> 家长的一句话 </div>
 <div class="card pad">
 <textarea class="momedit" id="momEdit" maxlength="60">${esc(S.settings.momMsg)}</textarea>
 <div style="display:flex;justify-content:space-between;align-items:center;margin-top:9px">
 <span class="small muted">最多 60 字，写点具体的会更有用</span>
 <button class="btn sm primary" id="btnMom">保存</button>
 </div>
 </div>

 <div class="section-title">奖励名称 <span>改成你们家愿意兑现的说法</span></div>
 <div class="card pad">
 ${SHOP.map(c => { const item = shopItem(c.k); return `<div class="field"><div><div class="fl">${c.p} 星</div><div class="fd">原来的名称：${esc(c.n)}</div></div><div class="fc" style="display:flex;gap:8px;flex-wrap:wrap"><input class="numin" style="width:140px;text-align:left" data-rn="${c.k}" maxlength="16" value="${esc(item.n)}"><input class="numin" style="width:220px;text-align:left" data-rd="${c.k}" maxlength="40" value="${esc(item.d)}"></div></div>`; }).join('')}
 <div style="margin-top:10px"><button class="btn sm primary" id="btnRewardSave">保存奖励名称</button></div>
 </div>

 <div class="section-title"> 数据 <span>只存在当前浏览器里</span></div>
 <div class="card pad">
 <div class="field"><div><div class="fl">导出备份</div><div class="fd">换电脑、换浏览器、移动文件或清理浏览器数据前，先导出一份 JSON</div></div>
 <div class="fc"><button class="btn sm ghost" id="btnExport">导出 JSON</button></div></div>
 <div class="field"><div><div class="fl">导入并恢复</div><div class="fd">用以前导出的备份恢复进度。导入会覆盖当前进度，导入前请先再导出一份</div></div>
 <div class="fc"><button class="btn sm ghost" id="btnImport">选择备份文件</button><input type="file" id="fileImp" accept="application/json,.json" hidden></div></div>
 <div class="field"><div><div class="fl">清空进度</div><div class="fd">单词、星星、奖励券全部删除，不可恢复</div></div>
 <div class="fc"><button class="btn sm ghost" id="btnReset" style="color:var(--rd)">清空</button></div></div>
 </div>

 <div class="section-title">关于与隐私 <span>WordQuest 1604 · v1.2</span></div>
 <div class="card pad">
 <p class="small" style="line-height:1.9;color:var(--ink2)">本软件附带一份 1604 词的初中阶段学习词表，含序号、音标、释义、例句和记忆提示。这不是学校或课程标准的官方出版物。词表来源和再分发权利仍待权利人确认，确认前请勿把词表当作已获授权的商品内容对外销售。<br>
 进度、星星、奖励券和家长留言只保存在当前浏览器、当前打开方式对应的本地存储里。换文件夹、换浏览器，或从直接打开文件改成用网址打开，都会看到另一份进度。换电脑或清理浏览器数据前，请先导出备份。<br>
 学习记录不上传到作者的服务器，没有账号、广告和内购。朗读使用这台设备自己的语音功能。跟读会请求麦克风，录音只用于当场回放。若浏览器提供语音识别，识别过程由该浏览器处理。<br>
 学习节奏为 1 / 3 / 7 天：学完后的第 1 天、第 3 天、第 7 天复习，答对进入下一阶段，答错第二天再来。一个词要在英→中、中→英、听音→中三个方向都通过，才算掌握。</p>
 </div>
 `;

 $$('[data-new]').forEach(b => b.onclick = () => { S.settings.dailyNew = +b.dataset.new; save(); renderParent(); toast('每日新词已设为 ' + b.dataset.new + ' 个'); });
 $$('[data-rev]').forEach(b => b.onclick = () => { S.settings.dailyReview = +b.dataset.rev; save(); renderParent(); toast('每日复习已设为 ' + b.dataset.rev + ' 个'); });
 $$('[data-rate]').forEach(b => b.onclick = () => { S.settings.rate = +b.dataset.rate; save(); renderParent(); speak('Hello, let us learn some words.'); });
 $('#btnMom').onclick = () => { const v = $('#momEdit').value.trim(); if (!v) return toast('写一句吧'); S.settings.momMsg = v; save(); renderToday(); toast('已保存，首页会显示'); };
 const rewardSave = $('#btnRewardSave');
 if (rewardSave) rewardSave.onclick = () => {
 const next = {};
 SHOP.forEach(c => {
 const nEl = document.querySelector('[data-rn="' + c.k + '"]');
 const dEl = document.querySelector('[data-rd="' + c.k + '"]');
 const n = ((nEl && nEl.value) || '').trim();
 const d = ((dEl && dEl.value) || '').trim();
 if ((n && n !== c.n) || (d && d !== c.d)) next[c.k] = { n: n || c.n, d: d || c.d };
 });
 S.settings.rewardText = next;
 save(); renderParent(); toast('奖励名称已保存');
 };
        const bp = $('#btnPlan');
        if (bp) bp.onclick = () => {
            const a = Math.floor(+($('#inpFrom').value || 0)), b = Math.floor(+($('#inpTo').value || 0));
            if (!(a >= 1 && a <= TOTAL) || !(b >= 1 && b <= TOTAL)) return toast('两个序号都要在 1–' + TOTAL + ' 之间');
            if (b < a) return toast('截止序号不能小于开始序号');
            if (b - a + 1 > 120) return toast('一次别超过 120 个词，分几天来');
            const n = WS.filter(w => w.no >= a && w.no <= b && stOf(w.no) === 0).length;
            if (!n) return toast('这一段里的词都已经开始了，换一段吧');
            setPlan(a, b); refresh(); toast('今天学 #' + a + ' – #' + b + '，其中没学的 ' + n + ' 个', 3200);
        };
        const bpa = $('#btnPlanAuto');
        if (bpa) bpa.onclick = () => { clearPlan(); refresh(); toast('已回到自动接续'); };
 const bs = $('#btnStart');
 if (bs) bs.onclick = () => {
 const v = Math.floor(+($('#inpStart').value || 0));
 if (!(v >= 1 && v <= TOTAL)) return toast('请输入 1–' + TOTAL + ' 之间的序号');
 const will = WS.filter(w => w.no <= v && stOf(w.no) === 0).length;
 if (!will) return toast('到第 ' + v + ' 号为止，都已经录过了');
 confirmBox('录入已学单词', `把第 1–${v} 号里还没标记的 <b>${will}</b> 个词标记为「已学」，并排进复习？`, '确认录入', () => {
 const n = markLearnedUpTo(v);
 refresh(); toast('已录入 ' + n + ' 个词，新词从下一号开始', 3000); checkBadges();
 });
 };
 $('#btnExport').onclick = exportData;
 $('#btnImport').onclick = () => $('#fileImp').click();
 $('#fileImp').onchange = importData;
 $('#btnReset').onclick = () => confirmBox('清空所有进度', '单词、星星、奖励券、徽章会全部删除，<b>不可恢复</b>。<br>家长密码会保留。建议先导出备份。', '确定清空', () => {
 const keptPin = S.settings && S.settings.parentPin;
 S = defaultState();
 if (keptPin) S.settings.parentPin = keptPin;
 save();
 PARENT_UNLOCKED = false;
 PAGE = 'today'; nav('today'); toast('已清空，重新开始吧');
 });
 }
 function exportData() {
 const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
 const a = document.createElement('a');
 a.href = URL.createObjectURL(blob);
 a.download = `WordQuest-1604-备份-${today()}.json`;
 document.body.appendChild(a); a.click(); a.remove();
 setTimeout(() => URL.revokeObjectURL(a.href), 3000);
 toast('备份已导出');
 }
 function importData(e) {
 const f = e.target.files && e.target.files[0]; if (!f) return;
 const r = new FileReader();
 r.onload = () => {
 try {
 const obj = JSON.parse(r.result);
 if (!obj || typeof obj !== 'object' || !obj.words || typeof obj.words !== 'object' || Array.isArray(obj.words)) throw new Error('bad');
 confirmBox('导入并恢复', '导入会覆盖当前全部进度，确定用这份备份恢复吗？', '恢复', () => {
 const keptPin = S.settings && S.settings.parentPin;
 S = obj; ensure(); rollDay();
 if (keptPin && !(S.settings && S.settings.parentPin)) S.settings.parentPin = keptPin;
 save(); renderTop(); nav('parent'); toast('备份已恢复');
 });
 } catch (err) { toast('文件格式不对，导入失败'); }
 e.target.value = '';
 };
 r.readAsText(f);
 }

 /* ---------- word detail ---------- */
 function openWord(no) {
 const w = BY.get(no); if (!w) return;
 const r = S.words[no] || { st: 0, due: '', learned: '', ok: 0, bad: 0, last: '' };
 const st = r.st || 0;
 const statusText = isGrad(no) ? '已毕业' : isMastered(no) ? '已掌握 · 7 天后抽查' : ({ 0: '还没学', 1: '刚学 · 明天复习', 2: 'D+1 通过 · 三天后复习', 3: 'D+3 通过 · 七天后复习' }[st] || '学习中');
 const statusCls = isGrad(no) || isMastered(no) ? 'green' : ({ 0: 'gray', 1: 'orange', 2: 'blue', 3: 'purple' }[st] || 'gray');
 const lv = levelOf(no), ch = CHAPTERS[Math.floor(lv.i / 5)];
 const tl = [1, 2, 3, 4].map((n, i) => `<div class="tl-step ${st > n ? 'on' : ''} ${st === n ? 'cur' : ''}"><div class="dot"></div>${['学', 'D+1', 'D+3', 'D+7'][i]}</div>`).join('');

 openModal(`
 <div class="mHead">
 <div>
 <div class="detail-word">${esc(w.w)}</div>
 <div class="detail-ph"><span>${esc(w.ph)}</span><button class="spk sm" data-spk="${esc(w.w)}">${I("volume")}</button></div>
 </div>
 <button class="mClose" data-close>${I("close", "sm")}</button>
 </div>
 <div class="mBody">
 <div class="meta-row">
 <span class="pill ${statusCls}">${statusText}</span>
 <span class="pill gray">#${w.no}</span>
 <span class="pill blue">${ch.ic} 第 ${lv.i + 1} 站</span>
 ${r.bad ? `<span class="pill pink">错 ${r.bad} 次</span>` : ''}
 </div>
 <div class="dsec"><h4>释义</h4><div class="defs">${w.g.map(g => `<div class="d">${esc(g)}</div>`).join('')}</div></div>
 ${w.tip.length ? `<div class="dsec"><div class="tipbox"><b>怎么记</b>${w.tip.map(esc).join('<br>')}</div></div>` : ''}
 ${w.ex ? `<div class="dsec"><h4>例句</h4><div class="ex-en">${esc(w.ex.en)}</div><div class="ex-zh">${esc(w.ex.zh)}</div></div>` : ''}
 <div class="dsec"><h4>复习进度</h4><div class="timeline">${tl}</div>
 <div class="small muted" style="margin-top:8px">${r.due ? `下次复习：<b style="color:var(--ink)">${r.due}</b>` : '还没进入复习队列'}${r.learned ? ` · 首次学习 ${r.learned}` : ''}</div>
 </div>
 </div>
 <div class="mfoot">
 <button class="btn ghost" id="wdUnfamiliar">标为不熟</button>
 <button class="btn green" id="wdMaster">✓ 标记已掌握</button>
 ${st ? `<button class="btn ghost" id="wdReset" style="color:var(--muted)">重置</button>` : ''}
 </div>`);

 $('#wdMaster').onclick = () => { markMastered(no); sfxStar(); openWord(no); refresh(); toast('已标记为「已掌握」'); };
 $('#wdUnfamiliar').onclick = () => { const rr = rec(no); rr.st = 1; rr.due = addD(today(), 1); rr.learned = rr.learned || today(); save(); openWord(no); refresh(); toast('已加入明天的复习'); };
 const wr = $('#wdReset');
 if (wr) wr.onclick = () => { delete S.words[no]; save(); closeModal(); refresh(); toast('已重置'); };
 }
 function refresh() { renderTop(); renderPage(PAGE); }

 /* ---------- modal ---------- */
 function openModal(html) { $('#modalCard').innerHTML = html; $('#modal').hidden = false; }
 function closeModal() { $('#modal').hidden = true; }
 function confirmBox(title, msg, okText, onOk) {
 openModal(`<div class="mHead"><div style="font-size:18px;font-weight:800">${esc(title)}</div><button class="mClose" data-close>${I("close", "sm")}</button></div>
 <div class="mBody"><p style="font-size:13px;color:var(--ink2);line-height:1.75">${msg}</p></div>
 <div class="mfoot"><button class="btn ghost" data-close>取消</button><button class="btn primary" id="cfmOk">${esc(okText)}</button></div>`);
 $('#cfmOk').onclick = () => { closeModal(); onOk(); };
 }

 /* ---------- pages meta / nav ---------- */
 const PAGES = {
 today: { t: '今日', s: '按 1·3·7 天复习，不赶进度' },
 map: { t: '冒险地图', s: '40 个关卡，8 段旅程' },
 review: { t: '复习', s: '到期就复习，答对往后退一步' },
 arcade: { t: '游戏厅', s: '换着玩法，练不一样的东西' },
 words: { t: '单词库', s: '1604 个词，一眼看到学到哪' },
 rewards: { t: '奖励小铺', s: '用星星换家里约定好的奖励' },
 badges: { t: '成就徽章', s: '慢慢收集' },
 parent: { t: '家长中心', s: '目标、数据和备份' },
 };
 function nav(p) {
 if (!PAGES[p]) return;
 if (PAGE === 'parent' && p !== 'parent') PARENT_UNLOCKED = false;
 PAGE = p;
 $$('.page').forEach(el => el.classList.toggle('active', el.id === 'page-' + p));
 $$('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.page === p));
 $('#pageTitle').textContent = PAGES[p].t;
 $('#pageSub').textContent = PAGES[p].s;
 $('#content').scrollTop = 0;
 renderPage(p);
 }
 function renderPage(p) {
 if (p === 'today') renderToday();
 else if (p === 'map') renderMap();
 else if (p === 'review') renderReview();
 else if (p === 'arcade') renderArcade();
 else if (p === 'words') renderWords();
 else if (p === 'rewards') renderRewards();
 else if (p === 'badges') renderBadges();
 else if (p === 'parent') renderParent();
 }

 /* ---------- sessions ---------- */
 function startLearnFromLevel(i) {
 const l = LEVELS[i];
 const pool = l.list.filter(w => stOf(w.no) === 0).slice(0, S.settings.dailyNew);
 if (!pool.length) { toast('这一关的新词都学过了，去闯关或者复习吧'); return; }
 beginStudy(pool, i);
 }
 function startLearn(limit) {
 const pool = limit ? newWords(limit) : todayNewWords();
 if (!pool.length) { toast('1604 个词都学过啦！去复习巩固吧'); nav('review'); return; }
 beginStudy(pool, null);
 }
 function beginStudy(pool, level) {
 touchStreak();
 SES = { mode: 'study', list: pool, i: 0, level: level == null ? null : level, started: Date.now() };
 $('#overlay').hidden = false;
 $('#ovScore').innerHTML = `新词 <b>1</b> / ${pool.length}`;
 $('#ovBar').style.width = '0%';
 renderStudy();
 }
 function touchStreak() {
 const t = today();
 if (S.streak.last === t) return;
 const y = addD(t, -1);
 S.streak.cur = (S.streak.last === y) ? S.streak.cur + 1 : 1;
 S.streak.last = t;
 S.streak.best = Math.max(S.streak.best, S.streak.cur);
 award(2, 'checkin');
 toast(`连续第 ${S.streak.cur} 天 +2 星`, 2600);
 checkStreakMs();
 save();
 }
 function checkStreakMs() {
 const ms = [{ d: 3, s: 10 }, { d: 7, s: 20 }, { d: 14, s: 30 }, { d: 30, s: 50 }];
 for (const m of ms) {
 if (S.streak.cur >= m.d && !S.streak.ms['m' + m.d]) {
 S.streak.ms['m' + m.d] = true;
 award(m.s, 'streak');
 S.rewards.unshift({ type: 'streak', icon: '', name: `连续 ${m.d} 天`, at: today(), stars: m.s });
 setTimeout(() => { sfxLevel(); toast(`连续 ${m.d} 天 +${m.s} 星`, 3000); }, 500);
 }
 }
 checkBadges();
 }
 function renderStudy() {
 const w = SES.list[SES.i], n = SES.list.length;
 $('#ovScore').innerHTML = `新词 <b>${SES.i + 1}</b> / ${n}`;
 $('#ovBar').style.width = Math.round(SES.i / n * 100) + '%';
 const dots = SES.list.map((x, i) => `<i class="${i <= SES.i ? 'on' : ''}"></i>`).join('');
 $('#ovBody').innerHTML = `<div class="ov-inner">
 <div class="study-top"><div class="st-k">新词</div><h3>先看一眼，再翻面考自己</h3></div>
 <div class="flip" id="flip">
 <div class="flip-inner">
 <div class="face front">
 <div class="ftag">单词</div>
 <div class="fcorner"><button class="spk" data-spk="${esc(w.w)}" title="听发音">${I("volume")}</button></div>
 <div class="fbody">
 <div class="bigword">${esc(w.w)}</div>
 <div class="bigph">${esc(w.ph)}</div>
 <div class="hintline">点卡片翻面 · 看看是什么意思</div>
 </div>
 <div class="ffoot"><button class="btn primary" id="btnFlip">翻面看释义</button></div>
 </div>
 <div class="face back">
 <div class="ftag">释义 · 记忆要点</div>
 <div class="fcorner"><button class="spk" data-spk="${esc(w.w)}" title="听发音">${I("volume")}</button></div>
 <div class="fbody">
 <div class="defs">${w.g.map(g => `<div class="d">${esc(g)}</div>`).join('')}</div>
 ${w.tip.length ? `<div class="tipbox"><b>怎么记</b>${w.tip.map(esc).join('<br>')}</div>` : ''}
 ${w.ex ? `<div class="exbox"><div class="en">${esc(w.ex.en)}</div><div class="zh">${esc(w.ex.zh)}</div></div>` : ''}
 </div>
 <div class="ffoot">
 <button class="btn ghost" id="btnAgain">还要再看</button>
 <button class="btn primary" id="btnKnow">记住了 </button>
 </div>
 </div>
 </div>
 </div>
 <div class="study-foot"><span>${SES.i + 1} / ${n}</span><div class="dots">${dots}</div><span>翻面后点「记住了」继续</span></div>
 </div>`;
 const flip = $('#flip');
 const doFlip = on => {
 flip.classList.toggle('flipped', on);
 scheduleFit();
 };
 flip.onclick = e => { if (e.target.closest('button')) return; doFlip(!flip.classList.contains('flipped')); };
 $('#btnFlip').onclick = e => { e.stopPropagation(); doFlip(true); };
 $('#btnAgain').onclick = e => { e.stopPropagation(); doFlip(false); };
 $('#btnKnow').onclick = e => { e.stopPropagation(); learnWord(w.no); advanceStudy(); };
 $$('[data-spk]').forEach(b => b.onclick = e => { e.stopPropagation(); speak(b.dataset.spk); });
 scheduleFit();
 }
 function scheduleFit() {
 [0, 40, 200, 420, 640].forEach(ms => setTimeout(fitFlip, ms));
 }
 function fitFlip() {
 const flip = $('#flip');
 if (!flip) return;
 const face = flip.classList.contains('flipped') ? flip.querySelector('.face.back') : flip.querySelector('.face.front');
 if (!face) return;
 const body = face.querySelector('.fbody'), foot = face.querySelector('.ffoot');
 let h = 3;
 if (body) {
 const cs = getComputedStyle(body);
 h += parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
 for (const ch of body.children) {
 const c2 = getComputedStyle(ch);
 h += ch.offsetHeight + parseFloat(c2.marginTop || 0) + parseFloat(c2.marginBottom || 0);
 }
 }
 if (foot) h += foot.offsetHeight;
 flip.style.height = clamp(Math.ceil(h) + 8, 260, Math.round(window.innerHeight * 0.64)) + 'px';
 }
 function advanceStudy() {
 SES.i++;
 if (SES.i >= SES.list.length) { startQuizFromStudy(); return; }
 renderStudy();
 $('#ovBar').style.width = Math.round(SES.i / SES.list.length * 100) + '%';
 }
 function startQuizFromStudy() {
 const qs = buildQuestions(SES.list, 'new');
 SES.mode = 'quiz'; SES.kind = 'new'; SES.questions = qs; SES.i = 0;
 SES.correct = 0; SES.wrong = 0; SES.combo = 0; SES.answers = []; SES.lock = false;
 toast('学完啦，来做个小测，答对就有星星', 2400);
 renderQuiz();
 }

 function startReview(list, kind) {
 if (!list || !list.length) { toast('没有可复习的单词'); return; }
 touchStreak();
 const batch = list.slice(0, reviewLimit());
 const qs = buildQuestions(batch, 'review');
 SES = { mode: 'quiz', kind: 'review', sub: kind, questions: qs, i: 0, correct: 0, wrong: 0, combo: 0, answers: [], lock: false, list: batch, started: Date.now() };
 $('#overlay').hidden = false;
 renderQuiz();
 }
 function startChallenge(level) {
 const l = LEVELS[level];
 const learned = l.list.filter(w => stOf(w.no) >= 1);
 if (learned.length < 8) { toast('先学这一关的词，至少 8 个再来闯关'); return; }
 touchStreak();
 const pool = shuffle(learned).slice(0, 10);
 SES = { mode: 'quiz', kind: 'challenge', level, questions: buildQuestions(pool, 'challenge'), i: 0, correct: 0, wrong: 0, combo: 0, answers: [], lock: false, list: pool, started: Date.now() };
 $('#overlay').hidden = false;
 renderQuiz();
 }

 /* ---------- question builder ---------- */
 function norm(s) { return String(s || '').toLowerCase().replace(/[\s\-'’]/g, ''); }
 function canSpell(w) { return /^[a-zA-Z][a-zA-Z'\-]*$/.test(w.w) && w.w.length >= 3 && w.w.length <= 14; }
 function levelPool(no) { const l = levelOf(no); return l.list; }
 function distract(w, pool, n, key) {
 const seen = new Set([key(w)]);
 const out = [];
 const cand = shuffle(pool).concat(shuffle(WS.slice(0, 400)));
 for (const x of cand) {
 if (x.no === w.no) continue;
 const k = key(x);
 if (!k || seen.has(k)) continue;
 seen.add(k); out.push(x);
 if (out.length >= n) break;
 }
 return out;
 }
 function buildQuestions(list, mode) {
 let pool = list.slice();
 if (mode === 'challenge' && pool.length > 10) pool = shuffle(pool).slice(0, 10);
 else if (mode === 'review') {
 const n = reviewLimit();
 if (pool.length > n) pool = pool.slice(0, n);
 }
 return shuffle(pool.map(w => makeQ(w)));
 }
 function makeQ(w, only) {
 const pool = levelPool(w.no);
 const r = rec(w.no);
 let kind;
 if (only) kind = only;
 else {
 const miss = DIRS.filter(k => !r.dir[k]);
 let want;
 if (miss.length === 3 && r.st <= 1) want = pick(['e2z', 'z2e']); // 第一次考，不先考听力
 else if (miss.length) want = pick(miss);
 else want = pick(DIRS);
 kind = want === 'li' ? 'listen' : want === 'z2e' ? 'zh2en' : 'en2zh';
 }
 if (canSpell(w) && Math.random() < 0.18) kind = 'spell';
 if (kind === 'spell') {
 const hint = w.w[0] + ' ' + Array(Math.max(0, w.w.length - 1)).fill('_').join(' ');
 return { kind, no: w.no, word: w, hint, answer: w.w };
 }
 if (kind === 'en2zh') {
 const others = distract(w, pool, 3, x => x.g[0]);
 const opts = shuffle([{ t: w.g[0], ok: true }].concat(others.map(x => ({ t: x.g[0], ok: false }))));
 if (opts.length < 4) return fallbackQ(w);
 return { kind, no: w.no, word: w, opts, answer: opts.findIndex(o => o.ok) };
 }
 const others = distract(w, pool, 3, x => x.w.toLowerCase());
 const opts = shuffle([{ t: w.w, ok: true }].concat(others.map(x => ({ t: x.w, ok: false }))));
 if (opts.length < 4) return fallbackQ(w);
 return { kind, no: w.no, word: w, opts, answer: opts.findIndex(o => o.ok) };
 }
 function fallbackQ(w) {
 const opts = shuffle([{ t: w.w, ok: true }].concat(WS.filter(x => x.no !== w.no).slice(0, 3).map(x => ({ t: x.w, ok: false }))));
 return { kind: 'zh2en', no: w.no, word: w, opts, answer: opts.findIndex(o => o.ok) };
 }

 /* ---------- quiz ---------- */
 function renderQuiz() {
 const q = SES.questions[SES.i], total = SES.questions.length;
 const labels = { en2zh: '英 中', zh2en: '中 英', listen: '听音选词', spell: '拼写' };
 $('#ovBar').style.width = Math.round(SES.i / total * 100) + '%';
 $('#ovScore').innerHTML = `第 <b>${SES.i + 1}</b> / ${total} 题 · 对 ${SES.correct}`;
 const dcount = dirCount(rec(q.word.no));

 let main = '', body = '';
 if (q.kind === 'en2zh') {
 main = `<div class="q-prompt">${esc(q.word.w)}</div><div class="q-ph">${esc(q.word.ph)}</div><div class="q-sub">选出正确的中文意思</div>`;
 } else if (q.kind === 'zh2en') {
 main = `<div class="q-zh">${esc(q.word.g[0])}</div><div class="q-sub">选出对应的英文单词</div>`;
 } else if (q.kind === 'listen') {
 main = `<button class="spk" id="btnPlay" >${I("volume", "lg")}</button><div class="q-sub">听发音，选出正确的单词 · 再点一次重播</div>`;
 } else {
 main = `<div class="q-zh">${esc(q.word.g[0])}</div><div class="q-ph">${esc(q.word.ph)}</div><div class="spell-hint" style="margin-top:10px">${esc(q.hint)}</div>`;
 }

 if (q.kind === 'spell') {
 body = `<div class="spellwrap">
 <input class="spell-input" id="spellInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="在这里拼写">
 <div class="spell-actions"><button class="btn ghost sm" id="btnHint">提示首字母</button><button class="btn primary" id="btnSpell">提交 Enter</button></div>
 </div>`;
 } else {
 body = `<div class="q-opts" id="opts">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${esc(o.t)}</span></button>`).join('')}</div>`;
 }

 $('#ovBody').innerHTML = `<div class="ov-inner">
 <div class="q-card">
 <div class="q-head"><span class="q-kind">${labels[q.kind]}</span><span class="q-dirs" title="这个词三个方向已过几个">${dcount} / 3</span><span class="q-combo ${SES.combo >= 2 ? 'on' : ''}">连对 ${SES.combo || 0}</span></div>
 <div class="q-main">${main}</div>
 ${body}
 <div class="feedback" id="fb"></div>
 <div class="fb-row" id="fbRow" style="display:none"><span class="small muted" id="fbTip"></span><button class="btn primary" id="btnNext">继续 </button></div>
 </div>
 <div class="study-foot"><span>${SES.kind === 'challenge' ? '闯关 · 第 ' + (SES.level + 1) + ' 站' : SES.kind === 'review' ? '复习' : '新词小测'}</span><span>答对 +1</span></div>
 </div>`;

 $('#btnNext').onclick = nextQ;
 if (q.kind === 'spell') {
 const inp = $('#spellInput');
 setTimeout(() => inp && inp.focus(), 60);
 $('#btnSpell').onclick = submitSpell;
 $('#btnHint').onclick = () => { inp.value = q.word.w[0]; inp.focus(); inp.setSelectionRange(1, 1); };
 inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitSpell(); } });
 } else {
 $$('#opts .opt').forEach(b => b.onclick = () => choose(+b.dataset.i, b));
 if (q.kind === 'listen') {
 const bp = $('#btnPlay');
 bp.onclick = () => speak(q.word.w);
 setTimeout(() => speak(q.word.w), 260);
 }
 }
 }

 function choose(i, el) {
 if (!SES || SES.lock) return;
 SES.lock = true;
 const q = SES.questions[SES.i];
 const ok = i === q.answer;
 $$('#opts .opt').forEach((b, j) => {
 b.classList.add('dis');
 if (j === q.answer) b.classList.add('correct');
 else if (j === i && !ok) b.classList.add('wrong');
 else b.classList.add('dim');
 });
 settle(ok, q, el);
 }
 function submitSpell() {
 if (!SES || SES.lock) return;
 const inp = $('#spellInput'); if (!inp) return;
 const val = norm(inp.value);
 if (!val) { inp.focus(); return; }
 SES.lock = true;
 const q = SES.questions[SES.i];
 const ok = val === norm(q.word.w);
 inp.disabled = true;
 inp.style.borderColor = ok ? 'var(--gr)' : 'var(--rd)';
 settle(ok, q, inp);
 }
 function settle(ok, q, el) {
 if (ok) {
 SES.correct++; SES.combo = (SES.combo || 0) + 1;
 sfxOk(); award(1, 'answer');
 if (el) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 6, 7); }
 if (SES.combo >= 3) sfxStar();
 } else { SES.wrong++; SES.combo = 0; sfxBad(); }
 SES.answers.push({ no: q.no, ok, kind: q.kind });
 $('#ovScore').innerHTML = `第 <b>${SES.i + 1}</b> / ${SES.questions.length} 题 · 对 ${SES.correct}`;
 const comboEl = $('.q-combo');
 if (comboEl) { comboEl.classList.toggle('on', SES.combo >= 2); comboEl.textContent = '连对 ' + SES.combo; }

 const fb = $('#fb');
 const correctText = q.kind === 'en2zh' ? q.word.g[0] : q.word.w;
 fb.className = 'feedback show ' + (ok ? 'ok' : 'no');
 fb.innerHTML = ok
 ? `<b>答对 +1 星${SES.combo >= 3 ? ' · 连对 ' + SES.combo : ''}</b>
 ${q.word.ex ? `<div class="fx-en">${esc(q.word.ex.en)}</div><div class="fx-zh">${esc(q.word.ex.zh)}</div>` : ''}`
 : `<b>正确答案：${esc(correctText)}</b>
 <div class="fx-en">${esc(q.word.w)} ${esc(q.word.ph)} · ${esc(q.word.g[0])}</div>
 ${q.word.ex ? `<div class="fx-zh">${esc(q.word.ex.en)}</div>` : ''}`;
 $('#fbRow').style.display = 'flex';
 $('#fbTip').textContent = ok ? '答对了，马上进入下一题' : '看一眼正确答案，再继续';
 clearTimeout(SES.timer);
 if (ok) SES.timer = setTimeout(nextQ, 1150);
 saveSoon();
 }
 function nextQ() {
 if (!SES) return;
 clearTimeout(SES.timer);
 if (SES.mode !== 'quiz') return;
 SES.lock = false;
 SES.i++;
 if (SES.i >= SES.questions.length) finishQuiz();
 else renderQuiz();
 }

 /* ---------- finish ---------- */
 function finishQuiz() {
 const total = SES.questions.length;
 const score = Math.round(SES.correct / total * 100);
 const d = day();
 d.correct += SES.correct; d.wrong += SES.wrong;
 S.stats.correct += SES.correct; S.stats.wrong += SES.wrong;
 S.stats.sessions++;
 graduate();
 const gains = [];

 if (SES.kind === 'review') {
 SES.answers.forEach(a => {
 const r = rec(a.no);
 if (a.ok) passWord(a.no, a.kind); else failWord(a.no, a.kind);
 r.ok += a.ok ? 1 : 0; r.bad += a.ok ? 0 : 1;
 r.last = today();
 });
 d.review += SES.answers.length;
 } else if (SES.kind === 'new') {
 SES.answers.forEach(a => {
 const r = rec(a.no);
 r.ok += a.ok ? 1 : 0;
 if (a.ok) r.dir[kindDir(a.kind)] = 1; else { r.bad += 1; r.dir[kindDir(a.kind)] = 0; }
 if (!r.grad && dirCount(r) === 3 && r.st >= 3) { if (!r.mAt) r.mAt = today(); }
 if (!r.grad && dirCount(r) === 3 && r.st < 3) { r.st = 3; if (!r.mAt) r.mAt = today(); r.due = addD(today(), 7); }
 r.last = today();
 });
 } else if (SES.kind === 'challenge') {
 SES.answers.forEach(a => { const r = rec(a.no); r.ok += a.ok ? 1 : 0; r.bad += a.ok ? 0 : 1; });
 d.challenge = (d.challenge || 0) + 1;
 const lv = S.levels[SES.level] || (S.levels[SES.level] = { best: 0, stars: 0 });
 lv.best = Math.max(lv.best || 0, score);
 lv.stars = Math.max(lv.stars || 0, starOf(score));
 }

 if (SES.correct > 0) { gains.push({ ic: 'check', t: `答对 ${SES.correct} 题`, v: '+' + SES.correct }); }
 award(3, 'session'); gains.push({ ic: 'target', t: '完成一次' + (SES.kind === 'review' ? '复习' : SES.kind === 'challenge' ? '闯关' : '学习'), v: '+3' });

 const prev = SES.kind === 'challenge' ? ((S.levels[SES.level] && S.levels[SES.level].best) || 0)
 : SES.kind === 'new' ? (S.stats.bestNew || 0) : (S.stats.bestReview || 0);
 let chest = null;

 if (score === 100) {
 award(10, 'perfect');
 S.stats.perfect++;
 gains.push({ ic: 'star', t: '满分奖励', v: '+10' });
 const bonus = { stars: 10, coupon: null };
 if (Math.random() < 0.28) {
 const cheap = ['hug', 'kiss', 'latiao'].map(shopItem);
 bonus.coupon = pick(cheap);
 }
 award(10, 'chest');
 gains.push({ ic: 'gift', t: '满分宝箱', v: '+10' });
 if (bonus.coupon) addCoupon(bonus.coupon, true);
 chest = bonus;
 S.rewards.unshift({ type: 'perfect', icon: '', name: '满分宝箱', at: today(), stars: 20 });
 }
 if (prev > 0 && score > prev && score >= 50) {
 const diff = score - prev;
 award(5, 'progress');
 S.stats.progress++;
 gains.push({ ic: 'chart', t: `比上次高 ${diff} 分`, v: '+5' });
 S.rewards.unshift({ type: 'progress', icon: '', name: `进步奖 · 比上次高 ${diff} 分`, at: today(), stars: 5 });
 }

 if (SES.kind === 'challenge') { const lv = S.levels[SES.level]; lv.best = Math.max(lv.best || 0, score); }
 else if (SES.kind === 'new') S.stats.bestNew = Math.max(S.stats.bestNew || 0, score);
 else S.stats.bestReview = Math.max(S.stats.bestReview || 0, score);

 SES.result = { score, gains, chest, stars: starOf(score), kind: SES.kind, level: SES.level, total, correct: SES.correct };
 save();
 const newBadges = checkBadges() || [];
 newBadges.forEach(b => gains.push({ ic: 'award', t: '徽章 · ' + b.n, v: '+5' }));
 renderTop();
 renderResult();
 save();
 }
 function starOf(score) { return score >= 100 ? 3 : score >= 80 ? 2 : score >= 60 ? 1 : 0; }
 function addCoupon(item, fromChest) {
 const code = 'WQ-' + Math.random().toString(36).slice(2, 6).toUpperCase();
 S.coupons.unshift({ id: 'c' + Date.now() + Math.floor(Math.random() * 99), key: item.k, name: item.n, at: today(), used: false, code, chest: !!fromChest });
 S.rewards.unshift({ type: 'coupon', icon: item.ic, name: (fromChest ? '宝箱掉落 · ' : '兑换 · ') + item.n, at: today(), stars: 0 });
 }

 function renderResult() {
 const r = SES.result;
 const color = r.score >= 80 ? 'var(--gr)' : r.score >= 60 ? 'var(--ye)' : 'var(--or)';
 const title = r.score === 100 ? '完美通关！' : r.score >= 80 ? '干得漂亮！' : r.score >= 60 ? '过关啦！' : '再来一次会更好';
 const sub = r.score === 100 ? '满分！宝箱已经给你准备好了' : r.score >= 60 ? '错的词明天会再见到一次，别担心' : '答错不扣星星，看看正确答案就是赚到';
 $('#ovBar').style.width = '100%';
 $('#ovScore').innerHTML = `得分 <b>${r.score}</b>`;
 $('#ovBody').innerHTML = `<div class="ov-inner">
 <div class="result">
 <div class="score-ring" id="scoreRing" style="background:conic-gradient(${color} 0deg,#EFE2CF 0)">
 <div class="sr-in"><div class="sr-n" id="scoreNum">0</div><div class="sr-l">得分</div></div>
 </div>
 <h2>${title}</h2>
 <div class="sub">${sub}</div>
 <div class="starrow" id="starrow">${[1, 2, 3].map(n => `<span class="s ${r.stars >= n ? 'on' : ''}">★</span>`).join('')}</div>
 <div class="gainbox">${r.gains.map(g => `<div class="gain"><span>${I(g.ic)}</span><span>${g.t}</span><b>${g.v}</b></div>`).join('')}</div>
 ${r.chest ? `<div class="chest show" id="chest">
 <div class="ci">${I("gift")}</div>
 <b>满分宝箱</b>
 <p>${r.chest.coupon ? '里面有一张「' + r.chest.coupon.n + '」券，已经放进券包' : '+10 颗星，已经到账'}</p>
 <button class="btn primary sm" id="btnChest" style="margin-top:10px">打开宝箱</button>
 </div>` : ''}
 <div class="result-actions">
 ${r.kind === 'challenge' ? `<button class="btn primary" id="btnAgain2">再闯一次</button><button class="btn ghost" id="btnBackMap">回到地图</button>`
 : r.kind === 'review' ? `<button class="btn primary" id="btnAgain2">再复习一批</button><button class="btn ghost" id="btnHome">回到今日</button>`
 : `<button class="btn primary" id="btnAgain2">再学一组</button><button class="btn ghost" id="btnHome">回到今日</button>`}
 </div>
 </div>
 </div>`;

 let cur = 0, target = r.score;
 const el = $('#scoreNum'), ring = $('#scoreRing');
 const step = () => {
 cur += Math.max(1, Math.ceil((target - cur) / 8));
 if (cur > target) cur = target;
 el.textContent = cur;
 ring.style.background = `conic-gradient(${color} ${cur * 3.6}deg,#EFE2CF 0)`;
 if (cur < target) setTimeout(step, 26);
 };
 setTimeout(step, 120);
 $$('#starrow .s').forEach((s, i) => { if (s.classList.contains('on')) setTimeout(() => s.classList.add('pop'), 320 + i * 160); });

 if (r.score >= 80) { setTimeout(() => { sfxStar(); confetti(window.innerWidth / 2, 140); }, 240); }
 const bc = $('#btnChest');
 if (bc) bc.onclick = () => {
 bc.disabled = true;
 sfxChest(); confetti(window.innerWidth / 2, 260);
 bc.textContent = '已打开';
 toast(r.chest.coupon ? ` 掉出一张「${r.chest.coupon.n}」券！` : ' +10 已到账', 3000);
 };
 const a2 = $('#btnAgain2'), home = $('#btnHome'), bm = $('#btnBackMap');
 if (a2) a2.onclick = () => { const kind = r.kind, lv = r.level; closeOverlay(); if (kind === 'challenge') startChallenge(lv); else if (kind === 'review') nav('review'); else startLearn(); };
 if (home) home.onclick = () => { closeOverlay(); nav('today'); };
 if (bm) bm.onclick = () => { closeOverlay(); nav('map'); };
 }

 function closeOverlay() {
 if (SES && SES.mode === 'quiz' && SES.i < (SES.questions || []).length && !SES.result) {
 confirmBox('退出这一轮？', '这一轮的星星和进度不会保存（已经标记学过的词会保留）。', '退出', () => { doCloseOverlay(); });
 return;
 }
 doCloseOverlay();
 }
 function doCloseOverlay() {
 if (typeof stopGame === 'function') stopGame();
 clearTimeout(SES && SES.timer);
 try { speechSynthesis.cancel(); } catch (e) { }
 SES = null;
 $('#overlay').hidden = true;
 renderTop(); renderPage(PAGE);
 }

 function starOfLevel(score) { return score >= 100 ? 3 : score >= 80 ? 2 : score >= 60 ? 1 : 0; }

 /* ---------- keyboard ---------- */
 document.addEventListener('keydown', e => {
 if (!$('#modal').hidden) { if (e.key === 'Escape') closeModal(); return; }
 if (!$('#overlay').hidden) {
 if (e.key === 'Escape') { closeOverlay(); return; }
 if (!SES) return;
 if (SES.mode === 'study') {
 if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); const f = $('#flip'); if (f) f.classList.toggle('flipped'); }
 return;
 }
 if (SES.mode !== 'quiz') return;
 const q = SES.questions[SES.i];
 if (!SES.lock) {
 if (q && q.kind !== 'spell' && /^[1-4]$/.test(e.key)) { const el = $$('#opts .opt')[+e.key - 1]; if (el) el.click(); }
 return;
 }
 if (e.key === 'Enter') { e.preventDefault(); nextQ(); }
 return;
 }
 if (e.key === 'Escape') { /* noop */ }
 });

 document.addEventListener('click', e => {
 const c = e.target.closest('[data-close]');
 if (c) { closeModal(); }
 const sp = e.target.closest('[data-spk]');
 if (sp) { speak(sp.dataset.spk); }
 const mq = e.target.closest('[data-master]');
 if (mq) {
 e.preventDefault(); e.stopPropagation();
 const no = +mq.dataset.master;
 markMastered(no); sfxStar(); renderWords(); renderTop(); toast('已标记为「已掌握」');
 return;
 }
 const wc = e.target.closest('.wcard');
 if (wc) { openWord(+wc.dataset.no); return; }
 if (e.target.id === 'modal') closeModal();
 });

 /* ---------- boot ---------- */
 function bindStatic() {
 $$('.nav-item').forEach(b => b.onclick = () => nav(b.dataset.page));
 $('#soundBtn').onclick = () => {
 S.settings.sfx = !S.settings.sfx;
 S.settings.tts = S.settings.sfx;
 save(); renderTop();
 toast(S.settings.sfx ? '声音已打开' : '声音已关闭');
 };
 $('#ovClose').onclick = closeOverlay;
 $('#wordsSearch').addEventListener('input', e => { WQ.q = e.target.value; WQ.limit = 120; renderWords(); });
 $$('#statusSeg button').forEach(b => b.onclick = () => {
 WQ.status = b.dataset.s; WQ.limit = 120;
 $$('#statusSeg button').forEach(x => x.classList.toggle('on', x === b));
 renderWords();
 });
 $('#levelSel').onchange = e => { WQ.level = e.target.value; WQ.limit = 120; renderWords(); };
 $('#btnMore').onclick = () => { WQ.limit += 120; renderWords(); };
 const sel = $('#levelSel');
 sel.innerHTML = `<option value="all">全部词段</option>` + LEVELS.map(l => `<option value="${l.i}">第 ${l.i + 1} 段 · ${l.from}-${l.to}</option>`).join('');
 }

 function boot() {
 if (location.hash === '#reset') {
 try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
 setTimeout(() => toast('进度不会从地址栏清空。请家长在家长中心操作。', 3600), 400);
 }
 S = load(); if (!S) S = defaultState();
 ensure();
 rollDay();
 const newGrad = graduate();
 bindStatic();
 renderTop();
 nav('today');
 if (!S.stats.sessions && Object.keys(S.words).length === 0) {
 setTimeout(() => toast('第一次用？点「开始今日学习」就好', 3200), 500);
 }
 setInterval(() => { save(); }, 30000);
 window.addEventListener('beforeunload', save);
 }
 /*__ARCADE__*/

 boot();
 /* 调试/自测入口（本地单机应用，方便排查与脚本化冒烟测试） */
 window.__WQ = {
 get S() { return S; }, set S(v) { S = v; },
 graduate, spotWords, isMastered, dirCount,
 get SES() { return SES; },
 newWords, learnWord, startLearn, startReview, beginStudy, nav,
 dueWords, counts, LEVELS, WS,
 startGame: (k, o) => startGame(k, o || {}), stopGame, arc,
 };
})();
