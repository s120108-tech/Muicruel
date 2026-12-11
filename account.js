const DB = 'mc_d', CUR = 'mc_u';
function getD() {
  const d = JSON.parse(localStorage.getItem(DB) || '{}');
  d.admin = { pw: '111514', p: (d.admin && d.admin.p) || 999999, l: ['Admin'] };
  if (d.edmond && d.edmond.p === 1145140000) delete d.edmond;
  localStorage.setItem(DB, JSON.stringify(d));
  return d;
}
function bar() {
  let b = document.getElementById('ab');
  if (!b) {
    b = document.createElement('div');
    b.id = 'ab';
    b.style.cssText = 'background:#0f172a;color:#fff;padding:8px 110px 8px 10px;font-size:.85rem;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid #334155';
    document.body.prepend(b);
  }
  const u = localStorage.getItem(CUR), d = getD();
  const rk = '<button onclick="showRank()" style="border-radius:10px;border:none;background:#FFE66D;color:#000;font-weight:bold;padding:3px 9px">🏆榜</button>';
  const adm = u === 'admin' ? '<button onclick="openAdmin()" style="border-radius:10px;border:none;background:#FF9F43;color:#000;font-weight:bold;padding:3px 9px">🛠️管理</button>' : '';
  b.innerHTML = (u && d[u])
    ? `${adm}${rk}👤<b>${u}</b>:${d[u].p}分 <button onclick="localStorage.removeItem(CUR);bar()" style="border-radius:10px;border:none;background:#64748b;color:#fff;padding:3px 8px">登出</button>`
    : `${rk}<button onclick="login()" style="border-radius:12px;border:none;background:#E94560;color:#fff;padding:4px 12px;font-weight:bold">🔑 登入/註冊</button>`;
}
function login() {
  const n = prompt('輸入用戶名：');
  if (!n) return;
  const u = n.trim(), d = getD();
  if (d[u]) {
    if (prompt('輸入密碼：') !== d[u].pw) return alert('❌密碼錯');
  } else {
    const pw = prompt('設定新密碼：');
    if (!pw) return;
    d[u] = { pw, p: 0, l: [] };
    localStorage.setItem(DB, JSON.stringify(d));
  }
  localStorage.setItem(CUR, u);
  bar();
}
function showRank() {
  const d = getD(), a = Object.entries(d).sort((x, y) => y[1].p - x[1].p);
  alert('🏆 排行榜\n' + a.slice(0, 10).map(([k, v], i) => `#${i + 1} ${k}: ${v.p}分`).join('\n'));
}
function openAdmin() {
  const d = getD(), u = prompt('修改用戶名：');
  if (!u) return;
  const pts = parseInt(prompt('新分數：'), 10);
  if (isNaN(pts)) return;
  if (!d[u]) d[u] = { pw: '123456', p: 0, l: [] };
  d[u].p = pts;
  localStorage.setItem(DB, JSON.stringify(d));
  bar();
}
function addPts(pts, t) {
  const u = localStorage.getItem(CUR), d = getD();
  if (!u || !d[u]) return alert('達標！請先登入帳戶即可自動入帳！');
  d[u].p += pts;
  localStorage.setItem(DB, JSON.stringify(d));
  bar();
  alert('🎉 達標 +' + pts + '分！');
}
window.addEventListener('DOMContentLoaded', () => {
  bar();
  const isD = location.pathname.includes('dual'), isS = location.pathname.includes('stage');
  if (!isD && !isS) return;
  const g = isD ? 30 : 20, pts = isD ? 100 : 50, nm = isD ? '雙手挑戰' : '單手挑戰';
  let h = 0, done = false;
  const q = document.createElement('div');
  q.style.cssText = 'max-width:640px;margin:8px auto;padding:8px;border-radius:12px;background:rgba(233,69,96,.2);border:2px solid #E94560;font-weight:bold;color:#fff';
  q.innerHTML = `🎯 ${nm}（<span id="qh">0</span>/${g}）➔ +${pts}分`;
  document.querySelector('.stage')?.prepend(q);
  ['play', 'triggerSound'].forEach(fn => {
    if (typeof window[fn] === 'function') {
      const o = window[fn];
      window[fn] = function(...a) {
        o.apply(this, a);
        if (!done) {
          h++;
          const e = document.getElementById('qh');
          if (e) e.innerText = h;
          if (h >= g) {
            done = true;
            q.style.borderColor = '#2ED573';
            addPts(pts, nm);
          }
        }
      };
    }
  });
});
