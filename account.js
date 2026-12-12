const DB = 'mc_d', CUR = 'mc_u', DEV_BAN = 'mc_dev_ban';
function getD() {
  const d = JSON.parse(localStorage.getItem(DB) || '{}');
  d.admin = { pw: '111514', p: (d.admin && d.admin.p) || 999999, l: ['Admin'], ban: false };
  localStorage.setItem(DB, JSON.stringify(d));
  return d;
}
function checkLock() {
  const u = localStorage.getItem(CUR), d = getD(), b = localStorage.getItem(DEV_BAN);
  if (u && d[u] && d[u].ban) localStorage.setItem(DEV_BAN, u);
  if (b && d[b] && !d[b].ban) localStorage.removeItem(DEV_BAN);
  const lock = localStorage.getItem(DEV_BAN);
  if (lock && u !== 'admin') {
    document.body.innerHTML = `<div style="position:fixed;inset:0;background:#090a16;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;z-index:999999;padding:20px;text-align:center"><div style="font-size:4rem">🚫</div><h1 style="color:#FF4757">存取已被拒絕</h1><p>帳戶「<b>${lock}</b>」及此裝置已被管理員封鎖。</p><a href="admin.html" style="margin-top:20px;padding:8px 18px;border-radius:20px;border:1px solid #555;color:#aaa;text-decoration:none">🔑 管理員後台解鎖</a></div>`;
    return true;
  }
  return false;
}
function bar() {
  if (checkLock()) return;
  let b = document.getElementById('ab');
  if (!b) { b = document.createElement('div'); b.id = 'ab'; b.style.cssText = 'background:#0f172a;color:#fff;padding:8px 110px 8px 10px;font-size:.85rem;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid #334155'; document.body.prepend(b); }
  const u = localStorage.getItem(CUR), d = getD();
  const rk = '<button onclick="showRank()" style="border-radius:10px;border:none;background:#FFE66D;color:#000;font-weight:bold;padding:3px 9px">🏆榜</button>';
  const adm = u === 'admin' ? '<button onclick="location.href=\'admin.html\'" style="border-radius:10px;border:none;background:#FF9F43;color:#000;font-weight:bold;padding:3px 9px">🛠️管理頁面</button>' : '';
  b.innerHTML = (u && d[u]) ? `${adm}${rk}👤<b>${u}</b>:${d[u].p}分 <button onclick="localStorage.removeItem(CUR);bar()" style="border-radius:10px;border:none;background:#64748b;color:#fff;padding:3px 8px">登出</button>` : `${rk}<button onclick="login()" style="border-radius:12px;border:none;background:#E94560;color:#fff;padding:4px 12px;font-weight:bold">🔑 登入/註冊</button>`;
}
function login() {
  const n = prompt('輸入用戶名：'); if (!n) return;
  const u = n.trim(), d = getD();
  if (u === 'admin') { if (prompt('管理員密碼：') !== '111514') return alert('❌ 密碼錯誤！'); }
  else if (d[u]) { if (d[u].ban) { localStorage.setItem(DEV_BAN, u); return checkLock(); } if (prompt('輸入密碼：') !== d[u].pw) return alert('❌ 密碼錯誤！'); }
  else { const pw = prompt('設定新密碼：'); if (!pw) return; d[u] = { pw, p: 0, l: [], ban: false }; localStorage.setItem(DB, JSON.stringify(d)); }
  localStorage.setItem(CUR, u); bar();
}
function showRank() {
  const d = getD(), a = Object.entries(d).filter(([, v]) => !v.ban).sort((x, y) => y[1].p - x[1].p);
  alert('🏆 排行榜\n' + a.slice(0, 10).map(([k, v], i) => `#${i + 1} ${k}: ${v.p}分`).join('\n'));
}
window.addEventListener('DOMContentLoaded', () => {
  if (checkLock()) return; bar();
  const isD = location.pathname.includes('dual'), isS = location.pathname.includes('stage');
  if (!isD && !isS) return;
  const g = isD ? 30 : 20, pts = isD ? 100 : 50, nm = isD ? '雙手挑戰' : '單手挑戰';
  let h = 0, done = false;
  const q = document.createElement('div');
  q.style.cssText = 'max-width:640px;margin:8px auto;padding:8px;border-radius:12px;background:rgba(233,69,96,.2);border:2px solid #E94560;font-weight:bold;color:#fff';
  q.innerHTML = `🎯 ${nm}（僅限鏡頭揮手：<span id="qh">0</span>/${g}）➔ +${pts}分`;
  document.querySelector('.stage')?.prepend(q);
  ['play', 'triggerSound'].forEach(fn => {
    if (typeof window[fn] === 'function') {
      const o = window[fn];
      window[fn] = function(...a) {
        o.apply(this, a);
        const v = document.querySelector('video');
        if (!done && v && v.readyState >= 2) {
          h++; const e = document.getElementById('qh'); if (e) e.innerText = h;
          if (h >= g) {
            done = true; q.style.borderColor = '#2ED573';
            const u = localStorage.getItem(CUR), d = getD();
            if (u && d[u] && !d[u].ban) { d[u].p += pts; localStorage.setItem(DB, JSON.stringify(d)); bar(); alert(`🎉 鏡頭揮手達標！已自動入帳 +${pts} 分！`); }
            else alert('🏆 達標！請先登入帳戶即可累積積分！');
          }
        }
      };
    }
  });
});
