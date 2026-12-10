function bar(){let b=document.getElementById('ab');if(!b){b=document.createElement('div');b.id='ab';b.style.cssText='background:#0f172a;color:#fff;padding:8px 110px 8px 10px;font-size:.85rem;display:flex;justify-content:center;gap:8px;flex-wrap:wrap;border-bottom:1px solid #334155';document.body.prepend(b);}const u=localStorage.getItem('mc_u'),d=JSON.parse(localStorage.getItem('mc_d')||'{}');b.innerHTML=u&&d[u]?`👤<b>${u}</b>｜🏆<b>${d[u].p}分</b> <button onclick="showLog()" style="border-radius:10px;border:none;background:#4ECDC4;padding:2px 8px">📜紀錄</button> <button onclick="localStorage.removeItem('mc_u');bar()" style="border-radius:10px;border:none;background:#64748b;color:#fff;padding:2px 8px">登出</button>`:`<button onclick="login()" style="border-radius:12px;border:none;background:#E94560;color:#fff;padding:4px 12px;font-weight:bold">🔑 登入 / 註冊帳戶（設密碼）</button>`;}
function login(){const n=prompt('請輸入用戶名稱：');if(!n||!n.trim())return;const u=n.trim(),d=JSON.parse(localStorage.getItem('mc_d')||'{}');if(d[u]){const pw=prompt(`歡迎回來 ${u}！請輸入密碼登入：`);if(pw!==d[u].pw)return alert('❌ 密碼錯誤，無法登入！');}else{const pw=prompt(`建立新帳戶「${u}」，請設定你的登入密碼：`);if(!pw)return alert('必須設定密碼才能建立帳戶！');d[u]={pw:pw,p:0,l:[]};alert(`🎉 帳戶「${u}」註冊成功！`);}localStorage.setItem('mc_d',JSON.stringify(d));localStorage.setItem('mc_u',u);bar();}
function showLog(){const u=localStorage.getItem('mc_u'),d=JSON.parse(localStorage.getItem('mc_d')||'{}');alert(`👤 ${u} 的成績紀錄：\n`+(d[u].l.join('\n')||'暫無挑戰紀錄'));}
function addPts(pts,t){const u=localStorage.getItem('mc_u'),d=JSON.parse(localStorage.getItem('mc_d')||'{}');if(!u||!d[u]){alert('🏆 挑戰達標！請先登入帳戶再按「領取積分」儲存 +'+pts+' 分！');return false;}d[u].p+=pts;d[u].l.unshift(t+' +'+pts+'分');localStorage.setItem('mc_d',JSON.stringify(d));bar();alert('🎉 恭喜！已儲存 +'+pts+' 分到帳戶！');return true;}
window.addEventListener('DOMContentLoaded',()=>{
  bar();
  const isDual=location.pathname.includes('dual'),isStage=location.pathname.includes('stage');
  if(!isDual&&!isStage)return;
  const goal=isDual?30:20,pts=isDual?100:50,name=isDual?'雙手協調挑戰':'單手光影挑戰';
  let hits=0,done=false,last=0;
  const q=document.createElement('div');
  q.style.cssText='max-width:640px;margin:10px auto;padding:10px;border-radius:14px;background:rgba(233,69,96,0.2);border:2px solid #E94560;font-weight:bold;color:#fff';
  q.innerHTML=`🎯 ${name}：揮動演奏滿 ${goal} 次（目前：<span id="qh">0</span>/${goal}）➔ 獎勵 +${pts}分`;
  document.querySelector('.stage')?.prepend(q);
  setInterval(()=>{const v=document.querySelector('video');if(v&&v.readyState>=2&&!done&&Date.now()-last>350){hits++;last=Date.now();document.getElementById('qh').innerText=hits;if(hits>=goal){done=true;q.style.background='rgba(46,213,115,0.25)';q.style.borderColor='#2ED573';q.innerHTML=`🏆 ${name}成功！ <button onclick="addPts(${pts},'${name}')" style="padding:4px 12px;border-radius:12px;border:none;background:#FFE66D;font-weight:bold;cursor:pointer">🎁 領取 +${pts}分</button>`;addPts(pts,name);}}},400);
});
