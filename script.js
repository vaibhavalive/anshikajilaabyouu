// Shared JS: flying hearts and small helpers
(function(){
  function createHeart(){
    const el=document.createElement('div');
    el.className='flying-heart';
    el.innerText='❤️';
    const size = Math.floor(18 + Math.random()*36);
    el.style.fontSize = size + 'px';
    el.style.left = (Math.random()*85) + 'vw';
    el.style.animationDuration = (3 + Math.random()*3) + 's';
    el.style.opacity = (0.6 + Math.random()*0.4).toString();
    el.style.transform = `translateY(0) scale(${0.8 + Math.random()*0.8}) rotate(${Math.random()*40-20}deg)`;
    document.body.appendChild(el);
    el.addEventListener('animationend', ()=>el.remove());
  }
  let heartInterval = setInterval(createHeart, 450);
  document.addEventListener('click', createHeart);
  window.startHearts = function(){ if(!heartInterval) heartInterval = setInterval(createHeart,450); }
  window.stopHearts = function(){ if(heartInterval){ clearInterval(heartInterval); heartInterval=null;} }

  // highlight active nav link
  document.addEventListener('DOMContentLoaded', ()=>{
    const path = location.pathname.split('/').pop() || 'Index.html';
    document.querySelectorAll('.nav-left a').forEach(a=>{
      const href = a.getAttribute('href').split('/').pop();
      if(href === path) a.classList.add('active');
    });
  });
})();
