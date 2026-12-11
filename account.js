const DB = 'mc_d', CUR = 'mc_u', DEV_BAN = 'mc_dev_ban';
function getD() {
  const d = JSON.parse(localStorage.getItem(DB) || '{}');
  d.admin = { pw: '111514', p: (d.admin && d.admin.p) || 999999, l: ['Admin'] };
  localStorage.setItem(DB, JSON.stringify(d));
  return d;
}
function checkLock() {
  const u = localStorage.getItem(CUR), d = getD();
  const bannedUser = localStorage.getItem(DEV_BAN);
  if (u && d[u] && d[u].ban) localStorage.setItem(DEV_BAN, u);
  if (bannedUser && d[bannedUser] && !d[bannedUser].ban) localStorage.removeItem(DEV_BAN);
  const lockName = localStorage.getItem(DEV_BAN);
  if (lockName && u !== 'admin') {
    document.body.innerHTML = `<div style="position:fixed;inset:0;background:#090a16;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:999999;padding:20px;text-align:center;font-family:sans-serif"><div style="font-size:4rem">🚫</div><h1 style="color:#FF4757;margin:10px 0">存取已被拒絕</h1><p style="color:#cbd5e1;max-width:400px">帳戶「<b>${lockName}</b>」及此裝置已被管理員封鎖，無法使用 Muicrue 網站任何功能。</p><button onclick="adminUnlock()" style="margin-top:25px;padding:8px 18px;border-radius:20px;border:1px solid #475569;background:transparent;color:#94a3b8;cursor:pointer">🔑 管理員解鎖</button></div>`;
    return true;
  }
  return false;
}
function adminUnlock() {
  const pw = prompt('請輸入 Admin 管理員密碼以解除此裝置封鎖：');
  if (pw === '111514') {
    const u = localStorage.getItem(DEV_BAN), d = getD();
    if (u && d[u]) d[u].ban = false;
    localStorage.setItem(DB, JSON.stringify(d));
    localStorage.removeItem(DEV_BAN);
    localStorage.removeItem(CUR);
    location.reload();
  } else if (pw !== null) alert('❌ 管理員密碼錯誤！');
}
function bar() {
  if (checkLock()) return;
  let b = document.getElementById('ab');
  if (!b) {
    b = document.createElement('div');
    b.id = 'ab';
    b.style.cssText = 'background:#0f172a;color:#fff;padding:8px 110px 8px 10px;font-size:.85rem;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid #334155';
    document.body.prepend(b);
  }
  const u = localStorage.getItem(CUR), d = getD();
  const rk = '<button onclick="showRank()" style="border-radius:10px;border:none;background:#FFE66D;color:#000;font-weight:bold;padding:3px 9px">🏆榜</button>';
  const adm = u === 'admin' ? '<button onclick="openAdmin()" style="border-radius:10px;border:none;background:#FF9F43;color:#000;font-weight:bold;padding:3px 9px">🛠️工具箱</button>' : '';
  b.innerHTML = (u && d[u])
    ? `${adm}${rk}👤<b>${u}</b>:${d[u].p}分 <button onclick="localStorage.removeItem(CUR);bar()" style="border-radius:10px;border:none;background:#64748b;color:#fff;padding:3px 8px">登出</button>`
    : `${rk}<button onclick="login()" style="border-radius:12px;border:none;background:#E94560;color:#fff;padding:4px 12px;font-weight:bold">🔑 登入/註冊</button>`;
}
function login() {
  const n = prompt('輸入用戶名：');
  if (!n) return;
  const u = n.trim(), d = getD();
  if (d[u]) {
    if (d[u].ban) { localStorage.setItem(DEV_BAN, u); return checkLock(); }
    if (prompt('輸入密碼：') !== d[u].pw) return alert('❌密碼錯');
  } else {
    const pw = prompt('設定新密碼：');
    if (!pw) return;
    d[u] = { pw, p: 0, l: [], ban: false };
    localStorage.setItem(DB, JSON.stringify(d));
  }
  localStorage.setItem(CUR, u);
  bar();
}
function showRank() {
  const d = getD(), a = Object.entries(d).filter(([, v]) => !v.ban).sort((x, y) => y[1].p - x[1].p);
  alert('🏆 排行榜\n' + a.slice(0, 10).map(([k, v], i) => `#${i + 1} ${k}: ${v.p}分`).join('\n'));
}
function openAdmin() {
  const d = getD(), act = prompt('🛠️ Admin 管理員工具箱\n1 = 修改用戶分數\n2 = 封鎖 / 解封用戶 (全站鎖定)\n3 = 徹底刪除用戶\n4 = 查看所有帳戶狀態');
  if (act === '1') {
    const u = prompt('輸入用戶名：'); if (!u) return;
    const pts = parseInt(prompt('輸入新分數：'), 10); if (isNaN(pts)) return;
    if (!d[u]) d[u] = { pw: '123456', p: 0, l: [], ban: false };
    d[u].p = pts; localStorage.setItem(DB, JSON.stringify(d)); bar(); alert('✅ 已修改分數！');
  } else if (act === '2') {
    const u = prompt('輸入要封鎖或解封的用戶名：');
    if (u && u !== 'admin' && d[u]) {
      d[u].ban = !d[u].ban;
      if (!d[u].ban && localStorage.getItem(DEV_BAN) === u) localStorage.removeItem(DEV_BAN);
      localStorage.setItem(DB, JSON.stringify(d)); bar();
      alert(d[u].ban ? `🚫 已封鎖用戶「${u}」（該用戶及裝置將無法使用網站）！` : `✅ 已解除用戶「${u}」的封鎖！`);
    }
  } else if (act === '3') {
    const u = prompt('輸入要刪除的用戶名：');
    if (u && u !== 'admin' && d[u]) { delete d[u]; localStorage.setItem(DB, JSON.stringify(d)); bar(); alert('🗑️ 已刪除！'); }
  } else if (act === '4') {
    alert(Object.entries(d).map(([k, v]) => `${v.ban ? '🚫[已封鎖]' : '✅'} ${k} (密碼:${v.pw}) ➔ ${v.p}分`).join('\n'));
  }
}
function addPts(pts, t) {
  const u = localStorage.getItem(CUR), d = getD();
  if (!u || !d[u] || d[u].ban) return alert('請先登入正常帳戶即可入帳！');
  d[u].p += pts; localStorage.setItem(DB, JSON.stringify(d)); bar(); alert('🎉 達標 +' + pts + '分！');
}
window.addEventListener('DOMContentLoaded', () => {
  if (checkLock()) return;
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
          h++; const e = document.getElementById('qh'); if (e) e.innerText = h;
          if (h >= g) { done = true; q.style.borderColor = '#2ED573'; addPts(pts, nm); }
        }
      };
    }
  });
});
