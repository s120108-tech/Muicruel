(function(){
  var saved=localStorage.getItem('muicrue-theme');
  var dark=window.matchMedia('(prefers-color-scheme:dark)').matches;
  document.documentElement.setAttribute('data-theme',saved||(dark?'dark':'light'));
  function refresh(b){b.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'☀️ 淺色模式':'🌙 深色模式'}
  function boot(){
    var b=document.createElement('button');b.className='theme-toggle';document.body.appendChild(b);refresh(b);
    b.onclick=function(){var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',next);localStorage.setItem('muicrue-theme',next);refresh(b)};
  }
  if(document.body)boot();else document.addEventListener('DOMContentLoaded',boot);
})();
