// Troca os vídeos do hero com fade, um depois do outro
const videos = [...document.querySelectorAll('.hero video')];
let i = 0;
const DURACAO = 5000; // ms de cada corte

function mostrar(n){
  videos.forEach((v,k)=>{
    if(k===n){ v.currentTime = 0; v.play().catch(()=>{}); v.classList.add('ativo'); }
    else { v.classList.remove('ativo'); setTimeout(()=>v.pause(),1200); }
  });
}
mostrar(0);
setInterval(()=>{ i = (i+1) % videos.length; mostrar(i); }, DURACAO);

// Quando a seção aparece na tela: linha desce e textos saem dela (volta ao sair por cima)
const bio = document.querySelector('.bio');
function rolar(){
  const r = bio.getBoundingClientRect();
  if (r.top < innerHeight*0.8) bio.classList.add('on');
  else bio.classList.remove('on');
}
addEventListener('scroll', rolar, {passive:true});
addEventListener('resize', rolar);
rolar();

// Player dos trabalhos: play/pause personalizado, um vídeo por vez, barra de progresso
const reels=[...document.querySelectorAll('.reel')];
reels.forEach(r=>{
  const v=r.querySelector('video'), barra=r.querySelector('.barra i');
  r.addEventListener('click',()=>{
    if(v.paused){
      reels.forEach(o=>{ if(o!==r){ o.querySelector('video').pause(); o.classList.remove('tocando'); } });
      v.muted=false; v.play(); r.classList.add('tocando');
    } else { v.pause(); r.classList.remove('tocando'); }
  });
  v.addEventListener('timeupdate',()=>{ barra.style.width=(v.currentTime/v.duration*100||0)+'%'; });
});

// Animações ao rolar: títulos, textos e cards entram quando aparecem na tela
const alvos=[
  ...document.querySelectorAll('.secao > h2')].map(e=>[e,'titulo',0]);
document.querySelectorAll('.sub, .link-seta, .faixa').forEach(e=>alvos.push([e,'',0.1]));
document.querySelectorAll('.reels, .servicos, .passos, .depos, .sobre-wrap .equipe').forEach(g=>{
  [...g.children].forEach((c,k)=>alvos.push([c,'',0.1+k*0.12]));
});
document.querySelectorAll('.cta-eyebrow, .cta-tit, .cta-btns, .cta-frases > div, .cta-contatos').forEach((e,k)=>alvos.push([e,'',k*0.1]));
document.querySelectorAll('.ft-marca > *').forEach((e,k)=>alvos.push([e,'',k*0.12]));
document.querySelectorAll('.ft-col').forEach((c,i)=>[...c.children].forEach((e,k)=>alvos.push([e,'',0.15+i*0.15+k*0.07])));
document.querySelectorAll('.ft-base > *').forEach((e,k)=>alvos.push([e,'',0.3+k*0.1]));
alvos.forEach(([el,extra,d])=>{ el.classList.add('anim'); if(extra) el.classList.add(extra); el.style.setProperty('--d',d+'s'); });
const obs=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('vis'); obs.unobserve(e.target); } }),{threshold:.15, rootMargin:'0px 0px -8% 0px'});
const obsFim=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('vis'); obsFim.unobserve(e.target); } }),{threshold:0});
alvos.forEach(([el])=>(el.closest('.ft')?obsFim:obs).observe(el));
const linha=document.querySelector('.cta-linha'); if(linha) obs.observe(linha);
