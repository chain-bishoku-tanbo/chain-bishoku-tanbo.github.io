{
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const yen = n => Number(n).toLocaleString('ja-JP');
const r1 = n => (Math.round(n * 10) / 10).toFixed(1);

/* ジャンル。色は6系統、絵は40四方。 */
const G = [
  ['牛丼・丼','a','<path d="M7 19c1-8 7-11 13-11s12 3 13 11" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 14l5 3M19 11l4 5M26 13l-2 4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M4 20h32c0 8-6 13-16 13S4 28 4 20z" fill="currentColor"/>'],
  ['定食・食堂','a','<rect x="3" y="9" width="34" height="23" rx="3" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="12" cy="25" r="4.5" fill="currentColor"/><circle cx="28" cy="25" r="4.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M10 15c5-4 11-4 16 0l4-3v6l-4-3c-5 4-11 4-16 0z" fill="currentColor"/>'],
  ['うどん・そば','b','<path d="M10 20V7M15 20V7M20 20V7M25 20V7" stroke="currentColor" stroke-width="2.6"/><path d="M29 20 36 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M4 20h32c0 8-6 13-16 13S4 28 4 20z" fill="currentColor"/>'],
  ['ラーメン','b','<circle cx="14" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14 16.5c-3 0-3-4.500 0-4.500 2 0 2 2.500.4 2.500" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M23 19V8h8v11" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M3 20h34c-1 6-4 10-9 12v3H12v-3c-5-2-8-6-9-12z" fill="currentColor"/>'],
  ['中華・餃子','b','<path d="M4 27C5 15 12 9 20 9s15 6 16 18c-9 4-23 4-32 0z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M10 14l2 6M16 10l1 7M24 10l-1 7M30 14l-2 6" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'],
  ['カレー','a','<ellipse cx="20" cy="22" rx="17" ry="11" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M20 13c8 0 13 4 13 9s-5 8-13 8c4-4-3-8 0-17z" fill="currentColor"/><circle cx="12" cy="20" r="1.4" fill="currentColor"/><circle cx="14" cy="25" r="1.4" fill="currentColor"/>'],
  ['とんかつ・揚げ物','c','<path d="M5 21c0-8 7-11 15-11s15 3 15 10-7 10-15 10S5 28 5 21z" fill="currentColor"/><path d="M12 9v22M19 9v22M26 9v22" stroke="var(--g)" stroke-width="2.2"/>'],
  ['寿司・海鮮','d','<path d="M4 20c3-8 11-11 20-10 6 1 11 4 12 9-8-2-22-2-32 1z" fill="currentColor"/><path d="M14 11l-3 6M22 10l-3 6M30 12l-3 5" stroke="var(--g)" stroke-width="2"/><rect x="6" y="22" width="28" height="9" rx="4.500" fill="none" stroke="currentColor" stroke-width="2.6"/>'],
  ['ハンバーガー・サンド','c','<path d="M5 17C6 9 13 7 20 7s14 2 15 10z" fill="currentColor"/><path d="M4 21c3 3 5-1 8 1s5-2 8 0 5-2 8 0 5 1 8-1" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M5 26h30c0 5-3 7-7 7H12c-4 0-7-2-7-7z" fill="currentColor"/>'],
  ['ファミレス・洋食','f','<circle cx="20" cy="20" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M5 8v7c0 3 4 3 4 0V8M7 8v25M34 8c-4 3-4 10-1 12v13" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'],
  ['パスタ・ピザ','f','<path d="M6 11c9-5 19-5 28 0L20 35z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path d="M8 14c8-4 16-4 24 0" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="16" cy="18" r="2.600" fill="currentColor"/><circle cx="24" cy="19" r="2.600" fill="currentColor"/><circle cx="20" cy="26" r="2.600" fill="currentColor"/>'],
  ['ステーキ・ハンバーグ','e','<path d="M3 26h34l-3 7H6z" fill="currentColor"/><path d="M8 22c0-7 5-10 13-10 7 0 11 3 11 7 0 3-3 4-6 4H10c-1 0-2 0-2-1z" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 17l3 3M22 16l3 3" stroke="currentColor" stroke-width="2.200"/>'],
  ['焼肉・牛たん','e','<circle cx="20" cy="22" r="13" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M9 17h22M7 22h26M9 27h22" stroke="currentColor" stroke-width="1.800"/><path d="M13 15c5-4 12-2 14 3s-3 9-8 8-10-8-6-11z" fill="currentColor"/>'],
  ['しゃぶしゃぶ・鍋','d','<path d="M7 18h26v7c0 5-4 8-8 8H15c-4 0-8-3-8-8z" fill="currentColor"/><path d="M3 21h4M33 21h4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M13 14c-3-3 2-4 0-8M20 14c-3-3 2-4 0-8M27 14c-3-3 2-4 0-8" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'],
  ['お好み焼き・たこ焼き','c','<circle cx="12" cy="24" r="8" fill="currentColor"/><circle cx="28" cy="24" r="8" fill="currentColor"/><path d="M8 22c2-3 5-3 8 0M24 22c2-3 5-3 8 0" fill="none" stroke="var(--g)" stroke-width="2"/><path d="M28 22 34 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/><path d="M4 33h32" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/>'],
  ['居酒屋・焼鳥','e','<path d="M8 14h18v19H8z" fill="currentColor"/><path d="M26 18h5c3 0 3 10 0 10h-5" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M8 14c-4-1-3-7 2-6 2-4 8-4 10 0 5-2 8 3 6 6z" fill="none" stroke="currentColor" stroke-width="2.400"/><path d="M13 19v9M18 19v9" stroke="var(--g)" stroke-width="2"/>'],
  ['カフェ・喫茶','f','<path d="M6 16h22v9c0 5-4 7-7 7h-8c-3 0-7-2-7-7z" fill="currentColor"/><path d="M28 19h4c3 0 3 8-1 8h-3" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M13 12c-2-2 2-3 0-6M21 12c-2-2 2-3 0-6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'],
  ['甘味・パン・アイス','f','<path d="M20 6a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm0 9.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9z" fill="currentColor"/><path d="M12 13l2 2M27 12l-1 3M30 22l-3 0M12 26l3-1M22 30l-1-3" stroke="var(--g)" stroke-width="2" stroke-linecap="round"/>'],
  ['弁当・惣菜・おにぎり','a','<path d="M20 6c2 0 3 1 4 3l10 18c2 4 0 6-3 6H9c-3 0-5-2-3-6L16 9c1-2 2-3 4-3z" fill="none" stroke="currentColor" stroke-width="2.600"/><path d="M13 22h14v11H13z" fill="currentColor"/>'],
  ['世界の料理・食べ放題','d','<path d="M6 26C6 16 12 11 20 11s14 5 14 15z" fill="currentColor"/><circle cx="20" cy="8" r="2.600" fill="currentColor"/><path d="M3 30h34" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M11 23c1-4 3-6 6-7" fill="none" stroke="var(--g)" stroke-width="2" stroke-linecap="round"/>']
];
const GM = Object.fromEntries(G.map(g => [g[0], g]));
const ico = g => `<svg class="i" viewBox="0 0 40 40" aria-hidden="true">${GM[g][2]}</svg>`;
const sty = g => `style="--g:var(--${GM[g][1]});--gf:var(--${GM[g][1]}f)"`;
const T = {s:'ひとり',f:'家族',m:'朝食',n:'深夜',b:'大盛・おかわり',a:'食べ放題',v:'野菜',j:'お酒',c:'長居',t:'持ち帰り',d:'ドリンクバー',r:'ドライブスルー'};
const TL = {s:'ひとりで入りやすい',f:'家族で行きやすい',m:'朝食がある',n:'深夜に開く店がある',b:'大盛やおかわりが得',a:'食べ放題がある',v:'野菜をとりやすい',j:'お酒を飲める',c:'ゆっくりできる',t:'持ち帰りしやすい',d:'ドリンクバーがある',r:'ドライブスルーの店がある'};
const A = {'北':'北海道','東':'東北','関':'関東','中':'中部','近':'近畿','西':'中国・四国','九':'九州・沖縄'};
const PR = {'北':['北海道'],'東':['青森','岩手','宮城','秋田','山形','福島'],'関':['茨城','栃木','群馬','埼玉','千葉','東京','神奈川'],'中':['新潟','富山','石川','福井','山梨','長野','岐阜','静岡','愛知'],'近':['三重','滋賀','京都','大阪','兵庫','奈良','和歌山'],'西':['鳥取','島根','岡山','広島','山口','徳島','香川','愛媛','高知'],'九':['福岡','佐賀','長崎','熊本','大分','宮崎','鹿児島','沖縄']};
const RG = {}; for (const [r, l] of Object.entries(PR)) for (const p of l) RG[p] = r;
const all = c => c.a.includes('全');
const area = c => c.pf.length === 47 ? '47都道府県' : all(c) || c.pf.length > 15 ? `${c.pf.length}都道府県` : c.pf.join('、');
/* 選んだ都道府県との関係。0ご当地 1広域 2全国 -1その県に店がない。wdは発祥の県の外まで広く展開しているチェーンで、発祥の県でもご当地に入れない。 */
const rel = (c, p) => !c.pf.includes(p) ? -1 : all(c) ? 2 : !c.wd && (c.o === p || c.pf.length === 1) ? 0 : 1;
const local = c => all(c) || c.wd ? '' : RG[c.o] ? c.o : c.pf.length === 1 ? c.pf[0] : '';
const bud = c => `${yen(c.lo)}〜${yen(c.hi)}円`;

let C = [], M = [], K = [], by = {};
let CHECKED = '';
const KEY = 'meshibotan', OLD = 'meshitoku2'; /* OLDは改名前に保存された記録の読み込み用 */
const blank = () => ({fav:[], vis:{}, log:[], goal:{k:2000,p:80,f:60,b:270}, pref:''});
let D = blank();
try { D = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || localStorage.getItem(OLD) || '{}')); } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); return true; } catch { toast('この画面では記録を保存できません'); return false; } };

const F0 = () => ({q:'', g:'', a:'', y:'', o:'s', t:[], loc:false});
let F = F0(), MF = {c:'', t:'-', y:'', k:'', q:'', o:'pc'}, lim = 60, mlim = 40, view = 'search', cmp = [], open = null, last = null, NF = '', SG = 'g';
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let day = iso(new Date());

let tt; const toast = s => { $('toast').textContent = s; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 2200); };
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

/* 店を探す */
function hits() {
  const q = norm(F.q).split(/\s+/).filter(Boolean);
  let r = C.filter(c => (!F.g || c.g === F.g) && (!F.a || (F.loc ? rel(c, F.a) === 0 : rel(c, F.a) >= 0)) &&
    (!F.y || (F.y === 'hi' ? c.hi >= 4000 : c.lo < +F.y)) && F.t.every(t => c.t.includes(t)) && q.every(w => c.x.includes(w)));
  const key = {s:(a,b) => (b.s||0) - (a.s||0) || a.i - b.i, y:(a,b) => a.lo - b.lo || a.hi - b.hi, k:(a,b) => a.k.localeCompare(b.k, 'ja')}[F.o];
  r.sort(key);
  if (q.length) r.sort((a,b) => q.some(w => b.xn.includes(w)) - q.some(w => a.xn.includes(w)));
  if (F.a) r.sort((a,b) => rel(a, F.a) - rel(b, F.a));
  return r;
}
const busy = () => F.q || F.g || F.a || F.y || F.t.length;
const tile = c => `<button class="tile" ${sty(c.g)} data-open="${c.i}">${ico(c.g)}<b>${esc(c.n)}</b><span class="m">${esc(c.m[0] || c.g)}</span>${D.vis[c.n] ? '<span class="st">行った</span>' : ''}${onNow(c.n).length ? '<span class="st">キャンペーン中</span>' : ''}<span class="p"><span>${bud(c)}</span>${c.s ? `<span>${yen(c.s)}店</span>` : ''}</span></button>`;
function drawSearch() {
  const r = hits();
  $('gen').innerHTML = `<button data-g="" aria-pressed="${!F.g}" style="--g:#fff;--gf:#1c1a12"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M7 7h11v11H7zM22 7h11v11H22zM7 22h11v11H7zM22 22h11v11H22z" fill="currentColor"/></svg>すべて</button>` +
    G.map(([n]) => `<button data-g="${n}" ${sty(n)} aria-pressed="${F.g === n}">${ico(n)}${n.replaceAll('・','・<wbr>')}</button>`).join('');
  $('tags').innerHTML = (F.a ? `<button class="chip" data-loc aria-pressed="${F.loc}">ご当地だけ</button>` : '') + Object.entries(T).map(([k,v]) => `<button class="chip" data-t="${k}" aria-pressed="${F.t.includes(k)}">${v}</button>`).join('');
  $('cnt').textContent = `${yen(r.length)}チェーン`;
  $('clr').hidden = !busy();
  const n = [0,0,0]; if (F.a) r.forEach(c => n[rel(c, F.a)]++);
  const H = {0:[`${F.a}のご当地チェーン`, ''], 1:[`${F.a}にも店がある広域チェーン`, ''], 2:[`${F.a}に店がある全国チェーン`, '']};
  let g = -1;
  $('tiles').innerHTML = r.slice(0, lim).map(c => { const k = F.a ? rel(c, F.a) : -1; if (k === g) return tile(c); g = k; return `<div class="gh"><h3>${H[k][0]}（${n[k]}）</h3>${H[k][1] ? `<p>${H[k][1]}</p>` : ''}</div>` + tile(c); }).join('');
  if (!r.length) $('tiles').innerHTML = '<p class="empty" style="grid-column:1/-1">合う店がありません。場面の条件を1つ外すか、都道府県を全国に戻してください。</p>';
  $('more').hidden = r.length <= lim;
  $('more').textContent = `続きを表示（残り${yen(r.length - lim)}）`;
  led();
}
/* キャンペーン。日付で開催中かどうかを決めるので、終わったものは自動で消える。 */
const today = () => iso(new Date());
const days = d => { const f = s => { const [y,m,x] = s.split('-').map(Number); return Date.UTC(y, m-1, x); }; return Math.round((f(d) - f(today())) / 864e5); };
const jd = d => { const [, m, x] = d.split('-').map(Number); return `${m}月${x}日`; };
function span(k) {
  if (!k.r) return k;
  const n = new Date(); for (let i = 0; i < 40; i++) { const d = new Date(n.getFullYear(), n.getMonth(), n.getDate() + i); if (k.r.includes(d.getDate())) return {...k, s:iso(d), e:iso(d)}; }
}
const live = () => K.map(span).filter(k => !k.e || days(k.e) >= 0);
const isOn = k => !k.s || days(k.s) <= 0;
let NOW = {}, NOWD = '';
function onNow(n) { if (NOWD !== today()) { NOWD = today(); NOW = {}; for (const k of live()) if (isOn(k) && k.y !== '福') for (const c of k.c) (NOW[c] ||= []).push(k); } return NOW[n] || []; }
const when = k => isOn(k) ? (k.e ? `${jd(k.e)}まで` : '終了日は未発表') : days(k.s) === 0 ? '今日' : k.e === k.s ? `${jd(k.s)}だけ` : `${jd(k.s)}から${k.e ? jd(k.e) + 'まで' : ''}`;
const left = k => isOn(k) ? (k.e ? (days(k.e) === 0 ? '今日まで' : days(k.e) === 1 ? '明日まで' : `あと${days(k.e)}日`) : '開催中') : days(k.s) === 1 ? '明日から' : `${days(k.s)}日後`;
const camp = k => `<article class="ca ${isOn(k) && k.e && days(k.e) <= 0 ? 'hot' : isOn(k) && k.e && days(k.e) <= 3 ? 'soon' : ''}"><div class="due"><span>${left(k)}</span><span>${when(k)}</span></div><div class="wh">${k.c.map(n => `<button ${sty(by[n].g)} data-open="${by[n].i}">${esc(n)}</button>`).join('')}</div><h3>${esc(k.t)}</h3>${k.d ? `<p>${esc(k.d)}</p>` : ''}${k.x ? `<p class="co">${esc(k.x)}</p>` : ''}<a href="${esc(k.u)}" target="_blank" rel="noopener">出典を見る</a></article>`;
const NT = {'':'すべて','割':'割引・クーポン','特':'限定・コラボ','福':'福袋','fav':'お気に入りの店'};
function drawNow() {
  const L = live(), pick = f => L.filter(k => !f || (f === 'fav' ? k.c.some(n => D.fav.includes(n)) : k.y === f || (f === '特' && k.y === '知')));
  $('nf').innerHTML = Object.entries(NT).map(([k,v]) => `<button class="chip" data-nf="${k}" aria-pressed="${NF === k}">${v} ${pick(k).length}</button>`).join('');
  const r = pick(NF), on = r.filter(isOn).sort((a,b) => (a.e || '9').localeCompare(b.e || '9')), nx = r.filter(k => !isOn(k)).sort((a,b) => a.s.localeCompare(b.s));
  const S = [['まもなく終わる', on.filter(k => k.e && days(k.e) <= 3)], ['開催中', on.filter(k => !k.e || days(k.e) > 3)], ['これから始まる', nx]];
  $('nl').innerHTML = S.filter(x => x[1].length).map(([h, l]) => `<h3 class="sec">${h}（${l.length}）</h3><div class="cl">${l.map(camp).join('')}</div>`).join('') || `<p class="empty" style="margin-top:16px">${NF === 'fav' ? 'お気に入りの店に、登録済みのキャンペーンはありません。' : '登録済みのキャンペーンはすべて終わりました。'}店の券を開くと、最新の情報を調べられます。</p>`;
  const old = -days(CHECKED);
  $('nlead').textContent = `${jd(CHECKED)}に調べた内容です。終わったものは日付で自動的に消えます。店や地域で内容が違うことがあるので、行く前に出典か公式アプリで確かめてください。${old >= 7 ? `調べてから${old}日たっているため、新しいものは載っていません。` : ''}`;
}
function led() {
  if (view === 'now') { const L = live().filter(isOn); $('led1').textContent = '開催中'; $('led2').textContent = `${L.length}件、今日まで${L.filter(k => k.e && days(k.e) === 0).length}件`; return; }
  const h = new Date().getHours();
  if (view === 'log') { $('led1').textContent = '行った店'; $('led2').textContent = `${C.filter(c => D.vis[c.n]).length} / ${C.length}`; return; }
  if (view === 'menu') { $('led1').textContent = '値段と栄養を比べる'; $('led2').textContent = $('mcnt').textContent; return; }
  $('led1').textContent = h < 10 ? 'おはようございます' : h < 17 ? 'お店を選んでください' : 'こんばんは';
  $('led2').textContent = `該当 ${yen(hits().length)} / ${yen(C.length)}`;
}

/* 栄養比較 */
const has = m => m.p != null, P100 = m => m.p / m.y * 100;
const inPref = n => !F.a || by[n].pf.includes(F.a);
const nrm = t => t.normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 96)).replace(/[\s・]/g, '').replace(/(唐|カラ)揚ゲ?/g, 'カラアゲ');
const SO = {pc:m => has(m) ? -P100(m) : null, p:m => has(m) ? -m.p : null, y:m => m.y, k:m => m.k, kc:m => -m.k / m.y, f:m => m.f, b:m => m.b, s:m => m.s};
function chainOpts() {
  const n = {}; for (const m of M) n[m.c] = (n[m.c] || 0) + 1;
  const l = Object.keys(n).filter(c => inPref(c) || c === MF.c).sort((a,b) => n[b] - n[a]);
  $('mc').innerHTML = '<option value="">すべて</option>' + l.map(c => `<option value="${esc(c)}">${esc(c)}（${n[c]}品）</option>`).join(''); $('mc').value = MF.c;
  const k = l.filter(inPref), t = k.reduce((s,c) => s + n[c], 0);
  $('mlead').textContent = `${F.a ? F.a + 'に店がある' : ''}${k.length}チェーンの${yen(t)}品を並べ替えられます。`;
}
function drawMenu() {
  chainOpts();
  const q = nrm(MF.q), v = SO[MF.o];
  const r = M.filter(m => (MF.c ? m.c === MF.c : inPref(m.c)) && (!MF.t || (MF.t === '-' ? m.t !== 'お子様' : m.t === MF.t)) && (!MF.y || m.y <= +MF.y) && (!MF.k || m.k <= +MF.k) && (!q || nrm(m.n + m.t + m.c).includes(q)))
    .map(m => [v(m), m]).sort((a,b) => (a[0] == null) - (b[0] == null) || a[0] - b[0]).map(x => x[1]);
  const un = r.filter(m => SO[MF.o](m) == null).length, w0 = MF.o === 's' ? '塩分' : 'たんぱく質などの値';
  $('mcnt').textContent = `${yen(r.length)}品`;
  $('mnote').textContent = !un ? '' : un === r.length ? `${w0}が公式の一覧にないため、この並び順では比べられません。値段かカロリーで並べてください。` : `${w0}が公式の一覧にない${yen(un)}品は、最後に並べています。`;
  $('mmore').hidden = r.length <= mlim; $('mmore').textContent = `続きを表示（残り${yen(r.length - mlim)}品）`;
  $('ml').innerHTML = r.length ? r.slice(0, mlim).map(m => { const e = m.p*4 + m.f*9 + m.b*4, w = x => `style="width:${x/e*100}%"`;
    return `<article class="mi"><div><span class="ch">${esc(m.c)}（${esc(m.t)}）</span><h3>${esc(m.n)}</h3></div>
    <div class="n"><b>${yen(m.y)}円</b><span>${yen(m.k)} kcal</span>${m.s != null ? `<span>塩分 ${r1(m.s)}g</span>` : ''}</div>
    ${has(m) ? `<div class="pfc" aria-hidden="true"><i class="kp" ${w(m.p*4)}></i><i class="kf" ${w(m.f*9)}></i><i class="kc" ${w(m.b*4)}></i></div>
    <div class="pl"><span class="kp">たんぱく質 ${r1(m.p)}g</span><span class="kf">脂質 ${r1(m.f)}g</span><span class="kc">炭水化物 ${r1(m.b)}g</span></div>` : ''}
    <p class="nt">${has(m) ? `100円あたりのたんぱく質 ${r1(P100(m))}g` : `100円あたり ${yen(Math.round(m.k / m.y * 100))}kcal`}${m.x ? `<br>${esc(m.x)}` : ''}</p>
    <div class="act"><button class="sm main" data-add="${m.i}">今日の記録に入れる</button><button class="sm" data-open="${by[m.c].i}">店の特徴</button></div></article>`; }).join('')
    : `<p class="empty">合う品がありません。${q ? '品名を短くするか、' : ''}値段やカロリーの条件をゆるめてください。</p>`;
}

/* 店の券 */
const X = '<button class="x" data-close aria-label="閉じる"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5 5 19"/></svg></button>';
function near(c) {
  return C.filter(o => o !== c).map(o => [o, (o.g === c.g ? 4 : 0) + [...c.t].filter(t => o.t.includes(t)).length + (o.a.includes('全') || [...c.a].some(a => o.a.includes(a)) ? 2 : -3) - Math.abs(o.lo - c.lo) / 400 + (o.s ? .5 : 0)])
    .sort((a,b) => b[1] - a[1]).slice(0, 4).map(x => x[0]);
}
function ticket(c) {
  const ms = M.filter(m => m.c === c.n).length, q = encodeURIComponent(c.n);
  $('sheet').innerHTML = `<div class="th" ${sty(c.g)}><p>${c.g}</p><h2 id="dt">${esc(c.n)}</h2>${X}</div><div class="tb" ${sty(c.g)}>
  <p>${esc(c.d)}</p>
  <dl class="fx"><div><dt>予算の目安（1人）</dt><dd>${bud(c)}</dd></div>${c.o ? `<div><dt>発祥</dt><dd>${esc(c.o)}</dd></div>` : ''}${c.s ? `<div><dt>店舗数</dt><dd>${yen(c.s)}店<small>${c.w}の調査</small></dd></div>` : ''}<div class="fw"><dt>店のある都道府県</dt><dd>${area(c)}</dd></div></dl>
  <h3>キャンペーン</h3>${live().filter(k => k.c.includes(c.n)).map(k => `<div class="li"><div><b>${esc(k.t)}</b><small>${left(k)}　${when(k)}${k.x ? '　' + esc(k.x) : ''}</small></div></div>`).join('')}<a class="link" style="display:inline-flex;align-items:center" href="https://www.google.com/search?q=${q}%20%E3%82%AD%E3%83%A3%E3%83%B3%E3%83%9A%E3%83%BC%E3%83%B3%20${new Date().getFullYear()}%E5%B9%B4${new Date().getMonth()+1}%E6%9C%88" target="_blank" rel="noopener">いまのキャンペーンを調べる</a>
  ${c.m.length ? `<h3>看板の品</h3><ul class="lst">${c.m.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
  <h3>向いている場面</h3><ul class="lst">${[...c.t].map(t => `<li>${TL[t]}</li>`).join('')}</ul>
  <div class="g2"><button class="sm ${D.fav.includes(c.n) ? 'on' : ''}" data-fav="${c.i}">${D.fav.includes(c.n) ? 'お気に入りから外す' : 'お気に入りに入れる'}</button><button class="sm ${D.vis[c.n] ? 'on' : ''}" data-vis="${c.i}">${D.vis[c.n] ? '行った店から外す' : '行った店に入れる'}</button>
  <button class="sm" data-cmp="${c.i}">${cmp.includes(c.i) ? '比較から外す' : '比較に入れる'}</button>${ms ? `<button class="sm" data-tomenu="${c.i}">栄養を見る（${ms}品）</button>` : `<a class="sm" href="https://www.google.com/search?q=${q}%20%E3%83%A1%E3%83%8B%E3%83%A5%E3%83%BC%20%E5%85%AC%E5%BC%8F" target="_blank" rel="noopener">メニューを調べる</a>`}
  <a class="sm" href="https://www.google.com/maps/search/?api=1&query=${q}${F.a ? '%20' + encodeURIComponent(F.a) : ''}" target="_blank" rel="noopener">近くの店を地図で見る</a><a class="sm" href="https://www.google.com/search?q=${q}%20%E5%85%AC%E5%BC%8F%E3%82%B5%E3%82%A4%E3%83%88" target="_blank" rel="noopener">公式サイトを調べる</a></div>
  <h3>条件の近い店</h3><div class="tiles">${near(c).map(tile).join('')}</div></div>`;
}
function show(i) { open = i; $('dlg').className = ''; ticket(C[i]); if (!$('dlg').open) $('dlg').showModal(); $('sheet').scrollTop = 0; }
function showCmp() {
  open = null; const s = cmp.map(i => C[i]); $('dlg').className = 'wide';
  const row = (h, f) => `<tr><th scope="row">${h}</th>${s.map(c => `<td>${f(c)}</td>`).join('')}</tr>`;
  $('sheet').innerHTML = `<div class="th" style="--g:var(--y);--gf:#1c1a12;color:#1c1a12"><p>${s.length}店</p><h2 id="dt">店を比べる</h2>${X}</div><div class="tb scroll"><table class="ct"><thead><tr><th></th>${s.map(c => `<th scope="col">${esc(c.n)}</th>`).join('')}</tr></thead><tbody>
  ${row('ジャンル', c => c.g)}${row('予算', bud)}${row('店舗数', c => c.s ? `${yen(c.s)}店` : '未掲載')}${row('地域', area)}${row('開催中', c => onNow(c.n).map(k => esc(k.t)).join('<br>') || 'なし')}${row('看板の品', c => c.m.map(esc).join('<br>') || '未掲載')}${row('特徴', c => esc(c.d))}${row('場面', c => [...c.t].map(t => T[t]).join('<br>'))}</tbody></table></div>`;
  if (!$('dlg').open) $('dlg').showModal(); $('sheet').scrollTop = 0;
}
function drawCmp() { $('cmp').hidden = !cmp.length; $('cmpt').textContent = cmp.map(i => C[i].n).join('、'); $('cmpo').disabled = cmp.length < 2; $('cmpo').textContent = cmp.length < 2 ? 'もう1店' : '比べる'; }

/* おまかせ */
function cond() {
  const l = [F.q && `「${F.q}」`, F.g, F.a, F.loc && 'ご当地だけ', F.y && $('bud').selectedOptions[0].textContent, ...F.t.map(t => T[t])].filter(Boolean);
  $('rcond').innerHTML = `${l.length ? `いまの条件は、${l.map(esc).join('、')}です。` : 'いまは条件を付けていません。'}${yen(hits().length)}チェーンから選びます。条件は<a href="#search">店を探す</a>で変えられます。`;
}
let spin;
function draw() {
  const r = hits(); if (!r.length) { $('rled').textContent = '合う店がありません'; return; }
  if (spin) return;
  let pick; do pick = r[Math.floor(Math.random() * r.length)]; while (r.length > 1 && pick.i === last); last = pick.i;
  const tk = $('tk'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; tk.classList.add('in'); $('go').classList.add('dn');
  const end = () => { clearInterval(spin); spin = 0; $('go').classList.remove('dn'); $('rled').textContent = '発券しました';
    tk.innerHTML = `<h3 class="dela">${esc(pick.n)}</h3><p style="text-align:center;font-weight:700">${pick.g}　${bud(pick)}</p><p>${esc(pick.d)}</p><button class="sm" data-open="${pick.i}">くわしく見る</button>`;
    void tk.offsetHeight; tk.classList.remove('in'); };
  if (calm) return end();
  spin = setInterval(() => { $('rled').textContent = r[Math.floor(Math.random() * r.length)].n; }, 80); setTimeout(end, 1100);
}

/* 記録 */
function drawLog() {
  const [y,m,d] = day.split('-').map(Number), dt = new Date(y, m-1, d), td = today();
  $('dlab').textContent = `${m}月${d}日（${'日月火水木金土'[dt.getDay()]}）`; $('dnext').disabled = day >= td; $('dnext').style.opacity = day >= td ? .35 : 1;
  const L = D.log.filter(e => e.d === day), sum = k => L.reduce((s,e) => s + (+e[k] || 0), 0);
  $('goals').innerHTML = [['k','カロリー','kcal',''],['p','たんぱく質','g','kp'],['f','脂質','g','kf'],['b','炭水化物','g','kc']].map(([k,n,u,c]) => `<div class="goal ${c}" ${c ? '' : 'style="--k:var(--ink)"'}><span>${n}</span><div><i style="width:${Math.min(100, sum(k)/(D.goal[k]||1)*100)}%"></i></div><span>${yen(Math.round(sum(k)))} / ${yen(D.goal[k])}${u}</span></div>`).join('');
  const mo = D.log.filter(e => e.d.slice(0,7) === day.slice(0,7)).reduce((s,e) => s + (+e.y || 0), 0);
  $('spend').textContent = `この日 ${yen(sum('y'))}円、${m}月の合計 ${yen(mo)}円${L.some(e => e.p === null) ? '。たんぱく質などの値がない品は、その3つの合計に入っていません' : ''}`;
  $('items').innerHTML = L.length ? L.map(e => `<div class="li"><div><b>${esc(e.n)}</b><small>${esc(e.c || '手入力')}　${yen(e.y||0)}円　${yen(e.k||0)}kcal</small></div><button class="sm" data-del="${e.id}">消す</button></div>`).join('') : '<p style="font-size:15px">まだ記録がありません。<a href="#menu">栄養比較</a>から品を選んで入れられます。</p>';
  $('gform').innerHTML = [['k','kcal'],['p','たんぱく質 g'],['f','脂質 g'],['b','炭水化物 g']].map(([k,n]) => `<label>${n}<input type="number" min="0" inputmode="numeric" data-goal="${k}" id="g-${k}" value="${D.goal[k]}"></label>`).join('');
  drawStamps();
  $('favs').innerHTML = D.fav.filter(n => by[n]).length ? `<div class="tiles">${D.fav.filter(n => by[n]).map(n => tile(by[n])).join('')}</div>` : '<p style="font-size:15px">店の券を開いて「お気に入りに入れる」を押すと、ここに並びます。</p>';
}
function drawStamps() {
  const op = new Set([...document.querySelectorAll('.sg[open]')].map(e => e.dataset.k)), n = C.filter(c => D.vis[c.n]).length;
  $('vn').textContent = n; $('vt').textContent = `/ ${C.length}チェーン`;
  document.querySelectorAll('[data-sg]').forEach(b => b.setAttribute('aria-pressed', b.dataset.sg === SG));
  const gs = SG === 'g' ? G.map(x => [x[0], x[0], C.filter(c => c.g === x[0])]) : Object.values(PR).flat().map((p, i) => [p, G[[0,2,8,7,12,9][i % 6]][0], C.filter(c => local(c) === p)]);
  $('stamps').innerHTML = gs.map(([g, co, l]) => { const v = l.filter(c => D.vis[c.n]).length;
    return `<details class="sg" ${sty(co)} data-k="${g}" ${op.has(g) ? 'open' : ''}><summary><em>${g}</em><span class="bx"><i style="width:${v/l.length*100}%"></i></span><span>${v} / ${l.length}</span></summary><div class="chips">${l.map(c => `<button class="chip" data-stamp="${c.i}" aria-pressed="${!!D.vis[c.n]}">${esc(c.n)}</button>`).join('')}</div></details>`; }).join('');
}
const push = e => { D.log.push({id:Date.now().toString(36) + Math.random().toString(36).slice(2,5), ...e}); return save(); };

/* 画面の切り替え */
function go(v) {
  view = ['search','now','menu','omakase','log'].includes(v) ? v : 'search';
  for (const s of ['search','now','menu','omakase','log']) $('v-' + s).hidden = s !== view;
  document.querySelectorAll('.tabs a').forEach(a => a.dataset.v === view ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  ({search:drawSearch, now:drawNow, menu:drawMenu, omakase:cond, log:drawLog})[view](); led();
}
const sync = () => { $('q').value = F.q; $('area').value = F.a; $('bud').value = F.y; $('sort').value = F.o; $('mc').value = MF.c; $('mt').value = MF.t; $('my').value = MF.y; $('mk').value = MF.k; $('mq').value = MF.q; $('mp').value = F.a; $('ms').value = MF.o; };
const again = () => { lim = 60; drawSearch(); };

document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) { if (ev.target === $('dlg')) $('dlg').close(); return; }
  const s = b.dataset;
  if ('open' in s) show(+s.open);
  else if ('close' in s) $('dlg').close();
  else if ('g' in s) { const x = $('gen').scrollLeft; F.g = F.g === s.g ? '' : s.g; again(); $('gen').scrollLeft = x; }
  else if ('t' in s) { F.t = F.t.includes(s.t) ? F.t.filter(t => t !== s.t) : [...F.t, s.t]; again(); }
  else if ('loc' in s) { F.loc = !F.loc; again(); }
  else if ('nf' in s) { NF = s.nf; drawNow(); }
  else if ('sg' in s) { SG = s.sg; drawStamps(); }
  else if ('add' in s) { const m = M[+s.add]; day = iso(new Date()); if (push({d:day, n:m.n, c:m.c, y:m.y, k:m.k, p:m.p, f:m.f, b:m.b})) toast('今日の記録に入れました'); }
  else if ('del' in s) { D.log = D.log.filter(e => e.id !== s.del); save(); drawLog(); }
  else if ('fav' in s) { const n = C[+s.fav].n; D.fav = D.fav.includes(n) ? D.fav.filter(x => x !== n) : [...D.fav, n]; save(); keep(() => ticket(C[+s.fav])); }
  else if ('vis' in s) { stamp(+s.vis); keep(() => ticket(C[+s.vis])); }
  else if ('stamp' in s) { stamp(+s.stamp); drawStamps(); led(); }
  else if ('cmp' in s) { const i = +s.cmp; if (cmp.includes(i)) cmp = cmp.filter(x => x !== i); else if (cmp.length > 2) return toast('比べられるのは3店までです'); else cmp.push(i); drawCmp(); keep(() => ticket(C[i])); toast(cmp.includes(i) ? '比較に入れました' : '比較から外しました'); }
  else if ('tomenu' in s) { const n = C[+s.tomenu].n; MF = {c:n, t:'', y:'', k:'', q:'', o:M.some(m => m.c === n && has(m)) ? 'pc' : 'k'}; mlim = 40; chainOpts(); sync(); $('dlg').close(); location.hash = 'menu'; if (view === 'menu') drawMenu(); scrollTo(0,0); }
});
const keep = f => { const y = $('sheet').scrollTop; f(); $('sheet').scrollTop = y; };
const stamp = i => { const n = C[i].n; if (D.vis[n]) delete D.vis[n]; else D.vis[n] = iso(new Date()); save(); };
$('dlg').addEventListener('close', () => { open = null; if (view === 'search') drawSearch(); if (view === 'log') drawLog(); });
$('q').addEventListener('input', e => { F.q = e.target.value; again(); });
$('area').addEventListener('change', e => { F.a = e.target.value; if (!F.a) F.loc = false; D.pref = F.a; save(); again(); });
$('bud').addEventListener('change', e => { F.y = e.target.value; again(); });
$('sort').addEventListener('change', e => { F.o = e.target.value; again(); });
$('clr').addEventListener('click', () => { const o = F.o; F = F0(); F.o = o; D.pref = ''; save(); sync(); again(); });
$('more').addEventListener('click', () => { lim += 60; drawSearch(); });
for (const [id,k] of [['mc','c'],['mt','t'],['my','y'],['mk','k'],['ms','o']]) $(id).addEventListener('change', e => { MF[k] = e.target.value; mlim = 40; drawMenu(); led(); });
$('mq').addEventListener('input', e => { MF.q = e.target.value; mlim = 40; drawMenu(); led(); });
$('mp').addEventListener('change', e => { F.a = e.target.value; if (!F.a) F.loc = false; D.pref = F.a; save(); if (MF.c && !inPref(MF.c)) MF.c = ''; mlim = 40; drawMenu(); led(); $('area').value = F.a; });
$('mmore').addEventListener('click', () => { mlim += 40; drawMenu(); });
$('go').addEventListener('click', draw);
$('cmpx').addEventListener('click', () => { cmp = []; drawCmp(); });
$('cmpo').addEventListener('click', showCmp);
const step = n => { const [y,m,d] = day.split('-').map(Number); day = iso(new Date(y, m-1, d+n)); drawLog(); };
$('dprev').addEventListener('click', () => step(-1)); $('dnext').addEventListener('click', () => step(1));
$('gform').addEventListener('change', e => { const k = e.target.dataset.goal; if (k) { D.goal[k] = Math.max(1, Math.round(+e.target.value) || 1); save(); drawLogKeep(); } });
const drawLogKeep = () => { const d = $('gform').parentElement; const o = d.open; drawLog(); d.open = o; };
$('add').addEventListener('submit', e => { e.preventDefault(); const v = i => +$('a-' + i).value || 0; if (push({d:day, n:$('a-n').value.trim(), c:'', y:v('y'), k:v('k'), p:v('p'), f:v('f'), b:v('b')})) toast('記録しました'); e.target.reset(); drawLogKeep(); });
$('bk').addEventListener('click', async () => { const s = JSON.stringify(D); try { await navigator.clipboard.writeText(s); toast('控えをコピーしました'); } catch { $('bt').value = s; $('bt').select(); toast('下の欄に控えを出しました。長押しでコピーしてください'); } });
$('br').addEventListener('click', () => { try { const o = JSON.parse($('bt').value); if (!Array.isArray(o.fav) || !Array.isArray(o.log) || typeof o.vis !== 'object') throw 0; D = Object.assign(blank(), o); save(); $('bt').value = ''; drawLog(); toast('控えから戻しました'); } catch { toast('控えの文字を最初から最後まで貼り付けてください'); } });
addEventListener('hashchange', () => { go(location.hash.slice(1)); scrollTo(0,0); });

const start = st => {
  if (RG[D.pref]) F.a = D.pref;
  if (st) { F = Object.assign(F, st.F); if (!RG[F.a]) F.a = ''; NF = st.NF || ''; SG = st.SG || 'g'; MF = Object.assign(MF, st.MF); lim = st.lim || 60; cmp = st.cmp || []; if (st.day) day = st.day; }
  Promise.all(['chains.json','menus.json','campaigns.json'].map(u => fetch(u).then(r => { if (!r.ok) throw 0; return r.json(); }))).then(([c, m, k]) => {
    C = c; M = m;
    C.forEach((c, i) => { c.i = i; by[c.n] = c; c.xn = norm(c.n + ' ' + c.k); c.x = norm([c.n, c.k, c.g, c.m.join(' '), c.d, c.o, ...(c.pf || [])].join(' ')); });
    M.forEach((m, i) => m.i = i);
    CHECKED = k.checked; K = k.items.map(x => ({...x, c:x.c.filter(n => by[n])})).filter(x => x.c.length);
    cmp = cmp.filter(i => C[i]);
    $('area').innerHTML = '<option value="">全国</option>' + Object.entries(PR).map(([k,v]) => `<optgroup label="${A[k]}">${v.map(p => `<option>${p}</option>`).join('')}</optgroup>`).join('');
    $('bud').innerHTML = [['','指定なし'],['600','600円以内'],['1000','1,000円以内'],['1500','1,500円以内'],['3000','3,000円以内'],['hi','ごちそう']].map(([k,v]) => `<option value="${k}">${v}</option>`).join('');
    $('mp').innerHTML = $('area').innerHTML; chainOpts();
    $('mt').innerHTML = '<option value="-">お子様以外</option><option value="">すべて</option>' + [...new Set(M.map(m => m.t))].map(n => `<option>${esc(n)}</option>`).join('');
    sync(); drawCmp(); led(); go(location.hash.slice(1));
  }).catch(e => { console.error(e); $('led1').textContent = '店の一覧を読み込めません。通信を確かめて開き直してください'; });
};
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({F, MF, lim, cmp, day, NF, SG}));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
