document.documentElement.setAttribute('data-theme','dark');
const b=document.createElement('button');b.className='theme-toggle';b.textContent='☀️ 淺色模式';document.body.appendChild(b);
b.onclick=()=>{const d=document.documentElement.getAttribute('data-theme')==='dark';d?document.documentElement.removeAttribute('data-theme'):document.documentElement.setAttribute('data-theme','dark');b.textContent=d?'🌙 深色模式':'☀️ 淺色模式';};
