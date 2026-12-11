const DB = 'mc_d', CUR = 'mc_u';
function getD() {
  const d = JSON.parse(localStorage.getItem(DB) || '{}');
  if (!d['admin']) d['admin'] = { pw: 'admin123', p: 999999, l: ['🛠️ 系統管理員'] };
  if (!d['edmond']) d['edmond'] = { pw: '123456', p: 1145140000, l: ['👑 傳奇大師 +1145140000分'] };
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
  const rk = '<button onclick="showRank()" style="border-radius:10px;border:none;background:#FFE66D;color:#000;font-weight:bold;padding:3px 9px">🏆排行榜</button>';
  const adm = u === 'admin' ? '<button onclick="openAdmin()" style="border-radius:10px;border:none;background:#FF9F43;color:#000;font-weight:bold;padding:3px 9px">🛠️Admin</button>' : '';
  b.innerHTML = (u && d[u])
    ? `${adm} ${rk} 👤<b>${u}</b>｜<b>${d[u].p}分</b> <button onclick="showLog()" style="border-radius:10px;border:none;background:#4ECDC4;padding:3px 8px">📜紀錄</button> <button onclick="localStorage.removeItem(CUR);bar()" style="border-radius:10px;border:none;background:#64748b;color:#fff;padding:3px 8px">登出</button>`
    : `${rk} <button onclick="login()" style="border-radius:12px;border:none;background:#E94560;color:#fff;padding:4px 12px;font-weight:bold">🔑 登入/註冊帳戶</button>`;
}
function login() {
  const n = prompt('請輸入用戶名稱：');
  if (!n || !n.trim()) return;
  const u = n.trim(), d = getD();
  if (d[u]) {
    const pw = prompt('請輸入密碼登入：');
    if (pw !== d[u].pw) return alert('❌ 密碼錯誤！');
  } else {
    const pw = prompt('設定新帳戶密碼：');
    if (!pw) return alert('必須設定密碼！');
    d[u] = { pw: pw, p: 0, l: [] };
    localStorage.setItem(DB, JSON.stringify(d));
  }
  localStorage.setItem(CUR, u);
  bar();
}
function showRank() {
  const d = getD(), a = Object.entries(d).sort((x, y) => y[1].p - x[1].p);
  const m = ['🥇', '🥈', '🥉'];
  alert('🏆 Muicrue 排行榜\n\n' + a.slice(0, 10).map(([k, v], i) => `${m[i] || '#' + (i + 1)} ${k} ── ${v.p} 分`).join('\n'));
}
function showLog() {
  const u = localStorage.getItem(CUR), d = getD();
  alert('📜 成績紀錄：\n' + (d[u].l.join('\n') || '暫無紀錄'));
}
function openAdmin() {
  const d = getD(), u = prompt('輸入要修改分數的用戶名：');
  if (!u) return;
  const pts = parseInt(prompt('輸入新分數：'), 10);
  if (isNaN(pts)) return;
  if (!d[u]) d[u] = { pw: '123456', p: 0, l: [] };
  d[u].p = pts;
  d[u].l.unshift('🛠️ Admin 調整為 ' + pts + '分');
  localStorage.setItem(DB, JSON.stringify(d));
  bar();
  alert('✅ 已修改！');
}
function addPts(pts, t) {
  const u = localStorage.getItem(CUR), d = getD();
  if (!u || !d[u]) return alert('🏆 挑戰達標！請先登入帳戶再遊玩即可自動入帳！');
  d[u].p += pts;
  d[u].l.unshift(t + ' +' + pts + '分');
  localStorage.setItem(DB, JSON.stringify(d));
  bar();
  alert('🎉 恭喜真實達標！已儲存 +' + pts + ' 分！');
}
window.addEventListener('DOMContentLoaded', () => {
  bar();
  const isDual = location.pathname.includes('dual'), isStage = location.pathname.includes('stage');
  if (!isDual && !isStage) return;
  const goal = isDual ? 30 : 20, pts = isDual ? 100 : 50, name = isDual ? '雙手協調挑戰' : '單手光影挑戰';
  let hits = 0, done = false;
  const q = document.createElement('div');
  q.style.cssText = 'max-width:640px;margin:10px auto;padding:10px;border-radius:14px;background:rgba(233,69,96,0.2);border:2px solid #E94560;font-weight:bold;color:#fff';
  q.innerHTML = `🎯 ${name}：真實演奏滿 ${goal} 次（目前：<span id="qh">0</span>/${goal}）➔ 獎勵 +${pts}分`;
  document.querySelector('.stage')?.prepend(q);
  ['play', 'triggerSound'].forEach(fn => {
    if (typeof window[fn] === 'function') {
      const orig = window[fn];
      window[fn] = function(...a) {
        orig.apply(this, a);
        if (!done) {
          hits++;
          const el = document.getElementById('qh');
          if (el) el.innerText = hits;
          if (hits >= goal) {
            done = true;
            q.style.background = 'rgba(46,213,115,0.25)';
            q.style.borderColor = '#2ED573';
            q.innerHTML = `🏆 ${name}真實達標！已派發 +${pts} 分！`;
            addPts(pts, name);
          }
        }
      };
    }
  });
});
