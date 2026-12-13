/* como: o trilho enche conforme o scroll (único movimento da seção) */
(()=>{const cm=document.querySelector(".cm");if(!cm)return;const seq=cm.querySelector(".cm-seq"),li=[...seq.children];
cm.classList.add("js");
const run=()=>{const h=innerHeight*.6,r=seq.getBoundingClientRect(),a=li[0].getBoundingClientRect().top+9,b=li[li.length-1].getBoundingClientRect().top+9;

seq.style.setProperty("--pr",(r.height?Math.min(1,Math.max(0,(h-r.top-9)/(r.height-18))):0).toFixed(3));
li.forEach(x=>x.classList.toggle("on",still||x.getBoundingClientRect().top+9<h))};
if(still){seq.style.setProperty("--pr",1);li.forEach(x=>x.classList.add("on"));return}
let t;const tick=()=>{cancelAnimationFrame(t);t=requestAnimationFrame(run)};
addEventListener("scroll",tick,{passive:true});addEventListener("resize",tick);run()})();
