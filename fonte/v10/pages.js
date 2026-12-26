
/* ===== About: slider de números (porta do initLineRevealSliders da astapable) ===== */
document.fonts.ready.then(()=>document.querySelectorAll("[data-slider-wrap]").forEach(wrap=>{
  const items=[...wrap.querySelectorAll("[data-slider-item]")],cur=wrap.querySelector("[data-current]"),fill=wrap.querySelector("[data-progress-fill]");
  const dur=(+wrap.dataset.autoplayDuration||5000)/1000;
  wrap.querySelector("[data-total]").textContent=items.length;
  const lines=items.map(it=>[...it.querySelectorAll("[data-slider-bullet] p,[data-slider-text]")]
    .flatMap(el=>SplitText.create(el,{type:"lines",mask:"lines",linesClass:"text-line"}).lines));
  let a=0,busy=false,call=null;
  const bar=()=>fill&&gsap.fromTo(fill,{xPercent:-100},{xPercent:0,duration:dur,ease:"none",overwrite:true});
  const go=n=>{
    if(busy||n===a)return;busy=true;const o=a;a=n;cur.textContent=a+1;bar();
    items[o].classList.remove("is--active");items[a].classList.add("is--active");
    const tl=gsap.timeline({onComplete:()=>{gsap.set(items[o],{autoAlpha:0});busy=false}});
    if(still){tl.to(items[o],{autoAlpha:0,duration:.4}).fromTo(items[a],{autoAlpha:0},{autoAlpha:1,duration:.4},0);return}
    gsap.set(items[o],{autoAlpha:1});gsap.set(items[a],{autoAlpha:1});gsap.set(lines[a],{yPercent:110});
    tl.to(lines[o],{yPercent:-110,duration:.6,ease:"power4.inOut",stagger:{amount:.25}},0)
      .addLabel("in",">-=0.3")
      .to(lines[a],{yPercent:0,duration:.7,ease:"power4.inOut",stagger:{amount:.4}},"in");
  };
  const auto=()=>{call&&call.kill();call=gsap.delayedCall(dur,()=>{go((a+1)%items.length);auto()})};
  wrap.querySelector("[data-next]").addEventListener("click",()=>{auto();go((a+1)%items.length)});
  wrap.querySelector("[data-prev]").addEventListener("click",()=>{auto();go((a-1+items.length)%items.length)});
  addEventListener("keydown",e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;
    if(e.key==="ArrowRight"){auto();go((a+1)%items.length)}if(e.key==="ArrowLeft"){auto();go((a-1+items.length)%items.length)}});
  bar();auto();
}));

/* ===== Ferramentas: dock da Apple (initToolkitBar) ===== */
(()=>{const tk=[...document.querySelectorAll(".toolkit-item")];
 tk.forEach((it,i)=>{const set=on=>{it.classList.toggle("hover",on);
   [[-1,"sibling-close"],[1,"sibling-close"],[-2,"sibling-far"],[2,"sibling-far"]].forEach(([d,c])=>tk[i+d]?.classList.toggle(c,on))};
  it.addEventListener("mouseenter",()=>{set(true);sfx("in")});it.addEventListener("mouseleave",()=>set(false))})})();

/* ===== letreiro "Em breve" (initCSSMarquee): só anda quando está na tela ===== */
document.querySelectorAll("[data-css-marquee]").forEach(m=>{
  m.querySelectorAll("[data-css-marquee-list]").forEach(l=>m.appendChild(l.cloneNode(true)));
  const ls=m.querySelectorAll("[data-css-marquee-list]");ls.forEach(l=>l.style.animationDuration=(l.offsetWidth/75)+"s");
  new IntersectionObserver(es=>es.forEach(e=>ls.forEach(l=>l.style.animationPlayState=e.isIntersecting&&!still?"running":"paused"))).observe(m);
});

/* ===== galeria: troca a cada 3 s ===== */
document.querySelectorAll("[data-gallery]").forEach(g=>{
  const tr=g.querySelector(".gallery-track"),n=tr.children.length,dots=g.querySelector(".gallery-dots");
  dots.innerHTML="<i></i>".repeat(n);let i=0;
  const show=k=>{i=k;gsap.to(tr,{xPercent:-100*i,duration:.6,ease:"power2.inOut"});[...dots.children].forEach((d,j)=>d.classList.toggle("on",j===i))};
  show(0);if(!still&&n>1)setInterval(()=>show((i+1)%n),3000);
});

/* abrir sempre no topo: só segue a âncora quando veio de um clique de outra página */
history.scrollRestoration="manual";
(()=>{const nav=performance.getEntriesByType("navigation")[0],fromLink=nav&&nav.type==="navigate"&&location.hash&&document.referrer;
  if(!fromLink){if(location.hash)history.replaceState(null,"",location.pathname+location.search);scrollTo(0,0)}})();

/* logo: a palavra depois do traço se digita; "Studio" fica mais tempo; no hover para em "Studio" */
(()=>{const el=document.querySelector("[data-logo-word]");if(!el||still)return;
  const WORDS=["Studio","Sites","Código","Design","Goiânia"],SYM="/!<>-_\\[]{}=+*^?#",HOLD={Studio:5200},link=el.closest("a"),key=document.querySelector("[data-logo-key]");
  let i=0,t,stop=false;const wait=ms=>new Promise(r=>t=setTimeout(r,ms));
  async function type(w){for(let n=el.textContent.length;n>0;n--){el.textContent=el.textContent.slice(0,-1);await wait(38)}
    for(const c of w){el.textContent+=SYM[Math.random()*SYM.length|0];await wait(40);el.textContent=el.textContent.slice(0,-1)+c;key&&key.animate([{transform:"translateY(0)"},{transform:"translateY(.08rem) scale(.97)"},{transform:"translateY(0)"}],{duration:110});await wait(62)}}
  async function loop(){while(!stop){await wait(HOLD[WORDS[i]]||1900);if(stop)break;i=(i+1)%WORDS.length;await type(WORDS[i])}}
  link.addEventListener("mouseenter",()=>{stop=true;clearTimeout(t);i=0;el.textContent="Studio"});
  link.addEventListener("mouseleave",()=>{if(stop){stop=false;loop()}});
  loop();})();

/* som de switch mecânico na tecla do logo: desce no hover, sobe ao sair, clique = desce e sobe */
function switchSfx(down){
  if(!AC||AC.state!=="running")return;
  const t=AC.currentTime,r=AC.sampleRate,v=1+(Math.random()*2-1)*.05,out=AC.createGain();out.gain.value=down?.55:.32;out.connect(AC.destination);
  const burst=(len,type,freq,q,gain,at)=>{const n=AC.createBufferSource(),b=AC.createBuffer(1,r*len,r),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,6);
    const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq*v;f.Q.value=q;const g=AC.createGain();g.gain.value=gain;
    n.buffer=b;n.connect(f).connect(g).connect(out);n.start(t+at)};
  burst(.008,"bandpass",down?4800:6200,2.5,.9,0);              // estalo do switch
  if(down){burst(.035,"lowpass",700,.8,.8,.004);                // corpo da tecla batendo
    const o=AC.createOscillator(),g=AC.createGain();o.type="triangle";o.frequency.setValueAtTime(170*v,t);o.frequency.exponentialRampToValueAtTime(85*v,t+.05);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.07);o.connect(g).connect(out);o.start(t);o.stop(t+.08)}
}
document.querySelectorAll("[data-logo-switch]").forEach(el=>{
  el.addEventListener("mouseenter",()=>switchSfx(true));
  el.addEventListener("mouseleave",()=>switchSfx(false));
  el.addEventListener("click",()=>{ac();switchSfx(true);setTimeout(()=>switchSfx(false),90)});
});

/* hero: o título se monta uma vez, da esquerda para a direita (o mesmo ASCII do logo, só aqui) */
(()=>{const h=document.querySelector(".hero-header .h1");if(!h||still)return;
  const SYM="/<>_#\\[]{}=+*^?",orig=h.innerHTML,label=h.textContent.replace(/\s+/g," ").trim(),cs=[];
  h.setAttribute("aria-label",label);
  [...h.childNodes].forEach(n=>{if(n.nodeType!==3)return;const f=document.createDocumentFragment();
    for(const ch of n.textContent){const s=document.createElement("span");s.className="h1-c off";s.textContent=ch;s.setAttribute("aria-hidden","true");f.append(s);if(ch.trim())cs.push(s)}
    n.replaceWith(f)});
  const D=850,W=5,t0=performance.now()+250;
  (function tick(){const p=Math.max(0,(performance.now()-t0)/D),k=p*(cs.length+W);
    cs.forEach((s,i)=>{if(i<k-W){s.classList.remove("off");s.removeAttribute("data-s")}
      else if(i<k){s.classList.remove("off");s.dataset.s=SYM[Math.random()*SYM.length|0]}});
    if(k<cs.length+W)setTimeout(tick,40);else{h.innerHTML=orig;h.removeAttribute("aria-label")}})();
})();
(()=>{const v=document.querySelector("[data-desk-video]");if(!v||still)return;v.play().catch(()=>{})})();


/* links do menu para seções da mesma página: desliza em vez de pular (12/12) */
(()=>{const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 const slide=(el,push)=>{const nav=document.querySelector(".nav"),y0=scrollY,y1=Math.max(0,el.getBoundingClientRect().top+scrollY-(nav?nav.offsetHeight+16:0)),d=y1-y0;if(still||Math.abs(d)<2){scrollTo(0,y1);return}
  const dur=Math.min(1400,Math.max(700,Math.abs(d)*.35)),t0=performance.now();
  const step=n=>{const k=Math.min(1,(n-t0)/dur);scrollTo(0,y0+d*ease(k));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step);
  if(push)history.pushState(null,"","#"+el.id)};
 document.addEventListener("click",e=>{const a=e.target.closest("a[href*='#']");if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const u=new URL(a.href,location.href);const norm=p=>p.replace(/\/index\.html$/,"/");if(norm(u.pathname)!==norm(location.pathname)||!u.hash)return;
  const el=document.getElementById(decodeURIComponent(u.hash.slice(1)));if(!el)return;e.preventDefault();slide(el,true)});
 if(location.hash){const el=document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if(el){scrollTo(0,0);addEventListener("load",()=>setTimeout(()=>slide(el,false),250),{once:true})}}
})();
/* botões com letras embaralhadas no hover: trava a largura natural para o botão não pulsar (12/12) */
(()=>{const els=[...document.querySelectorAll('[data-scramble-hover="link"]')].filter(e=>getComputedStyle(e).display!=="inline");
 const lock=()=>els.forEach(e=>{e.style.width="";const w=Math.max(e.offsetWidth,e.scrollWidth);if(w){e.style.boxSizing="border-box";e.style.whiteSpace="nowrap";e.style.width=w+1+"px"}});
 (document.fonts?document.fonts.ready:Promise.resolve()).then(lock);let t;addEventListener("resize",()=>{clearTimeout(t);t=setTimeout(lock,150)});
})();

/* menu ganha fundo depois de rolar (26/12) */
{const r=()=>document.body.classList.toggle("rolou",scrollY>8);addEventListener("scroll",r,{passive:true});r()}
