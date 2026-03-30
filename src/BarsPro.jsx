import { useState, useEffect, useRef } from "react";

const G = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Unbounded:wght@200;300;400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:#060608;color:#f0ece4;font-family:'DM Sans',sans-serif;font-weight:300;cursor:none;overflow-x:hidden}
#cur{position:fixed;width:10px;height:10px;background:#c8ff00;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:width .25s,height .25s,background .25s,border .25s;mix-blend-mode:difference}
#cur.big{width:52px;height:52px;background:transparent;border:1.5px solid #c8ff00;mix-blend-mode:normal}
nav{position:fixed;top:0;left:0;right:0;z-index:200;display:flex;align-items:center;justify-content:space-between;padding:28px 56px;background:linear-gradient(to bottom,rgba(6,6,8,.92),transparent)}
.logo{font-family:'Bebas Neue',sans-serif;font-size:22px;letter-spacing:.18em;color:#f0ece4;text-decoration:none}
.logo b{color:#c8ff00}
.nav-links{display:flex;gap:44px;list-style:none}
.nav-links a{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:#4a4850;text-decoration:none;transition:color .2s}
.nav-links a:hover{color:#f0ece4}
#hero{min-height:100vh;display:flex;flex-direction:column;justify-content:flex-end;padding:0 56px 96px;position:relative;overflow:hidden}
.hero-noise{position:absolute;inset:0;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.03'/%3E%3C/svg%3E");background-size:200px;opacity:.4;z-index:0}
.orb1{position:absolute;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(200,255,0,.09) 0%,transparent 70%);top:-200px;right:-100px;pointer-events:none;z-index:0}
.orb2{position:absolute;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(138,43,226,.08) 0%,transparent 70%);bottom:0;left:-100px;pointer-events:none;z-index:0}
.orb3{position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(0,200,255,.05) 0%,transparent 70%);top:30%;left:30%;pointer-events:none;z-index:0}
.hero-cnt{position:relative;z-index:1}
.hero-label{font-size:10px;letter-spacing:.28em;text-transform:uppercase;color:#c8ff00;margin-bottom:28px;display:flex;align-items:center;gap:14px;opacity:0}
.hero-label::before{content:'';display:block;width:28px;height:1px;background:#c8ff00}
.h-title{font-family:'Unbounded',sans-serif;font-weight:900;font-size:clamp(52px,9vw,140px);line-height:.9;letter-spacing:-.03em}
.lime{color:#c8ff00}
.ghost{color:rgba(240,236,228,.12);font-weight:200}
.dim-ghost{color:rgba(240,236,228,.32)}
.h-sub{margin-top:44px;font-size:15px;line-height:1.75;color:#5a5860;max-width:420px;opacity:0}
.h-sub b{color:#f0ece4;font-weight:500}
.hero-ctas{display:flex;gap:14px;margin-top:56px;opacity:0}
.btn-lime{background:#c8ff00;color:#060608;border:none;padding:18px 44px;font-family:'Unbounded',sans-serif;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;cursor:none;transition:transform .15s,box-shadow .2s;clip-path:polygon(0 0,100% 0,100% 72%,96% 100%,0 100%)}
.btn-lime:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(200,255,0,.28)}
.btn-ghost{background:transparent;color:#f0ece4;border:1px solid rgba(240,236,228,.16);padding:18px 44px;font-family:'Unbounded',sans-serif;font-size:10px;font-weight:400;letter-spacing:.14em;text-transform:uppercase;cursor:none;transition:border-color .2s,transform .15s}
.btn-ghost:hover{border-color:#f0ece4;transform:translateY(-3px)}
.h-counter{position:absolute;right:56px;bottom:80px;font-family:'Bebas Neue',sans-serif;font-size:clamp(140px,20vw,300px);color:rgba(240,236,228,.028);line-height:1;user-select:none;z-index:0;letter-spacing:-.02em}
.char{display:inline-block;will-change:transform,opacity}
.ticker-wrap{padding:22px 0;border-top:1px solid rgba(240,236,228,.07);border-bottom:1px solid rgba(240,236,228,.07);overflow:hidden;background:#0c0c0f}
.ticker-track{display:flex;gap:64px;white-space:nowrap;animation:tkr 22s linear infinite}
.ticker-item{flex-shrink:0;display:flex;align-items:center;gap:64px;font-family:'Bebas Neue',sans-serif;font-size:13px;letter-spacing:.22em;text-transform:uppercase;color:rgba(240,236,228,.18)}
.ticker-item .tdot{color:#c8ff00;font-size:7px}
@keyframes tkr{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.sec{padding:128px 56px}
.sec-tag{font-size:9px;letter-spacing:.32em;text-transform:uppercase;color:#c8ff00;margin-bottom:20px;display:flex;align-items:center;gap:10px}
.sec-tag::before{content:'';display:block;width:20px;height:1px;background:#c8ff00}
.sec-h{font-family:'Unbounded',sans-serif;font-weight:900;font-size:clamp(32px,4.5vw,72px);letter-spacing:-.025em;line-height:.95}
#pos{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start;background:#0c0c0f}
.pos-r p{font-size:14px;line-height:1.85;color:#5a5860;margin-bottom:18px}
.pos-r p b{color:#f0ece4;font-weight:500}
.diff-row{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid rgba(240,236,228,.06);padding:18px 0;gap:24px}
.diff-row:last-child{border-bottom:1px solid rgba(240,236,228,.06)}
.them{font-size:12px;color:#2e2d32;text-decoration:line-through;text-decoration-color:#2a292e}
.me{font-size:12px;color:#f0ece4;font-weight:500}
.stat-bar-wrap{margin-top:44px;display:flex;flex-direction:column;gap:14px}
.stat-bar{display:flex;align-items:center;gap:18px}
.stat-label{font-size:9px;letter-spacing:.15em;text-transform:uppercase;color:#4a4850;width:88px;flex-shrink:0}
.stat-track{flex:1;height:1px;background:rgba(240,236,228,.07);position:relative;overflow:hidden}
.stat-fill{height:100%;background:linear-gradient(90deg,#c8ff00,#7fff00);width:0;transition:width 1.4s cubic-bezier(.22,1,.36,1)}
.stat-num{font-family:'Bebas Neue',sans-serif;font-size:14px;letter-spacing:.1em;color:#c8ff00;width:36px;text-align:right}
#svc{background:#060608}
.svc-head{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:64px}
.svc-head p{font-size:12px;color:#4a4850;max-width:240px;text-align:right;line-height:1.7}
.svc-grid{display:grid;grid-template-columns:repeat(5,1fr)}
.svc-card{padding:40px 28px 36px;border:1px solid rgba(240,236,228,.06);border-right:none;position:relative;overflow:hidden;cursor:none;transition:background .3s}
.svc-card:last-child{border-right:1px solid rgba(240,236,228,.06)}
.svc-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#c8ff00,#7fff00);transform:scaleX(0);transform-origin:left;transition:transform .35s}
.svc-card:hover{background:rgba(200,255,0,.03)}
.svc-card:hover::before{transform:scaleX(1)}
.svc-num{font-size:9px;letter-spacing:.28em;color:#c8ff00;margin-bottom:36px}
.svc-icon{width:36px;height:36px;margin-bottom:20px;background:rgba(200,255,0,.07);display:flex;align-items:center;justify-content:center;font-size:16px}
.svc-card h3{font-family:'Unbounded',sans-serif;font-weight:700;font-size:13px;letter-spacing:.04em;margin-bottom:14px}
.svc-card p{font-size:11px;line-height:1.75;color:#4a4850}
.svc-badge{display:inline-block;margin-top:22px;font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:#c8ff00;border:1px solid rgba(200,255,0,.22);padding:4px 10px}
.phrases-wrap{padding:72px 0;overflow:hidden;background:#0c0c0f;border-top:1px solid rgba(240,236,228,.06);border-bottom:1px solid rgba(240,236,228,.06)}
.phrases-track{display:flex;gap:56px;white-space:nowrap;animation:tkr 28s linear infinite}
.phrase-el{flex-shrink:0;font-family:'Bebas Neue',sans-serif;font-size:16px;letter-spacing:.2em;text-transform:uppercase;color:rgba(240,236,228,.15);display:flex;align-items:center;gap:56px}
.ph-dot{color:#c8ff00;font-size:7px}
#cases{background:#060608}
.cases-list{margin-top:56px}
.case-row{display:grid;grid-template-columns:72px 1fr 1fr 100px;align-items:center;gap:40px;padding:32px 0;border-top:1px solid rgba(240,236,228,.06);cursor:none;position:relative;transition:padding-left .3s}
.case-row:last-child{border-bottom:1px solid rgba(240,236,228,.06)}
.case-row::after{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(to bottom,#c8ff00,transparent);transform:scaleY(0);transform-origin:top;transition:transform .35s}
.case-row:hover{padding-left:18px}
.case-row:hover::after{transform:scaleY(1)}
.c-num{font-family:'Bebas Neue',sans-serif;font-size:12px;letter-spacing:.2em;color:#2e2d32}
.c-name{font-family:'Unbounded',sans-serif;font-weight:700;font-size:clamp(16px,2vw,26px);letter-spacing:-.01em}
.c-desc{font-size:12px;line-height:1.65;color:#4a4850}
.c-type{font-size:9px;letter-spacing:.2em;text-transform:uppercase;color:#c8ff00;text-align:right}
.statement{padding:100px 56px;text-align:center;position:relative;overflow:hidden;background:#0c0c0f}
.statement::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 70% at 50% 50%,rgba(200,255,0,.04) 0%,transparent 70%);pointer-events:none}
.statement-txt{font-family:'Unbounded',sans-serif;font-weight:900;font-size:clamp(28px,5vw,80px);letter-spacing:-.03em;line-height:.95;position:relative}
#why{background:#060608}
.why-grid{display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid rgba(240,236,228,.06);margin-top:56px}
.why-item{padding:40px 28px 40px 0;border-right:1px solid rgba(240,236,228,.06)}
.why-item:last-child{border-right:none}
.why-n{font-family:'Bebas Neue',sans-serif;font-size:52px;color:rgba(200,255,0,.1);line-height:1;margin-bottom:20px}
.why-item h3{font-family:'Unbounded',sans-serif;font-weight:700;font-size:12px;letter-spacing:.04em;margin-bottom:12px;line-height:1.4}
.why-item p{font-size:11px;line-height:1.75;color:#4a4850}
#proc{background:#0c0c0f}
.proc-grid{display:grid;grid-template-columns:repeat(4,1fr);margin-top:56px;border:1px solid rgba(240,236,228,.06)}
.proc-step{padding:48px 36px;border-right:1px solid rgba(240,236,228,.06);position:relative}
.proc-step:last-child{border-right:none}
.proc-bg-num{font-family:'Bebas Neue',sans-serif;font-size:88px;color:rgba(240,236,228,.028);line-height:1;margin-bottom:8px}
.proc-tag{font-size:9px;letter-spacing:.28em;text-transform:uppercase;color:#c8ff00;margin-bottom:14px}
.proc-step h3{font-family:'Unbounded',sans-serif;font-weight:700;font-size:14px;margin-bottom:12px}
.proc-step p{font-size:11px;line-height:1.75;color:#4a4850}
.proc-arrow{position:absolute;right:-14px;top:52px;width:28px;height:28px;background:#c8ff00;display:flex;align-items:center;justify-content:center;font-size:11px;color:#060608;font-weight:700;z-index:2}
.proc-step:last-child .proc-arrow{display:none}
#cta{padding:160px 56px;text-align:center;position:relative;overflow:hidden;background:#060608}
.cta-orb{position:absolute;width:800px;height:800px;border-radius:50%;background:radial-gradient(circle,rgba(200,255,0,.06) 0%,transparent 65%);top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none}
.cta-orb2{position:absolute;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(138,43,226,.05) 0%,transparent 65%);top:20%;right:10%;pointer-events:none}
.cta-eyebrow{font-size:9px;letter-spacing:.32em;text-transform:uppercase;color:#c8ff00;margin-bottom:28px;position:relative}
.cta-title{font-family:'Unbounded',sans-serif;font-weight:900;font-size:clamp(40px,7vw,108px);line-height:.92;letter-spacing:-.03em;margin-bottom:20px;position:relative}
.cta-sub{font-size:14px;color:#4a4850;margin-bottom:52px;line-height:1.7;position:relative}
.cta-sub b{color:#f0ece4;font-weight:500}
.cta-btns{display:flex;gap:14px;justify-content:center;position:relative}
footer{border-top:1px solid rgba(240,236,228,.07);padding:44px 56px;display:flex;align-items:center;justify-content:space-between;background:#060608}
.foot-logo{font-family:'Bebas Neue',sans-serif;font-size:17px;letter-spacing:.18em}
.foot-logo b{color:#c8ff00}
footer p{font-size:10px;color:#2e2d32;letter-spacing:.08em}
.foot-hint{font-size:10px;color:#2e2d32;font-style:italic}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:#060608}
::-webkit-scrollbar-thumb{background:#c8ff00;border-radius:2px}
`;

const SERVICES = [
  {n:"01",icon:"◈",title:"3D / CGI",desc:"Объёмные миры с нуля. Свет, материалы, атмосфера — всё под контролем.",tag:"Не рендер. Искусство."},
  {n:"02",icon:"⟡",title:"Интерактив",desc:"Курсор, скролл, касание — часть опыта. Пользователь не читает. Он чувствует.",tag:"Двигай. Запоминай."},
  {n:"03",icon:"□",title:"Сайты",desc:"Никаких конструкторов. Код, который работает быстро и выглядит дорого.",tag:"Один шанс. Навсегда."},
  {n:"04",icon:"↻",title:"Анимация",desc:"Каждый переход — намеренный. Не для красоты. Для ощущения.",tag:"Движение со смыслом."},
  {n:"05",icon:"◇",title:"Концепты",desc:"Умею думать визуально. Показываю мысль так, чтобы с первого взгляда всё стало ясно.",tag:"Идея — тоже продукт."},
];
const CASES = [
  {n:"001",name:"NOFORM",desc:"3D-айдентика, которую не забудешь. Люди присылают скриншоты друг другу.",type:"3D / Branding"},
  {n:"002",name:"VOIDSITE",desc:"Сайт «не как у всех в нише». Не похож ни на что. Конверсия выросла.",type:"Interactive Web"},
  {n:"003",name:"PHANTOM",desc:"CGI-кампания. Продукт должен выглядеть дороже, чем стоит. Теперь выглядит именно так.",type:"CGI / Campaign"},
  {n:"004",name:"RAWFORM",desc:"Визуальный концепт за 72 часа. Клиент запустил производство на следующей неделе.",type:"Concept / Art"},
];
const WHY = [
  {n:"01",title:"Один человек,\nполный контроль",desc:"Никакого «испорченного телефона». Ты говоришь мне — я делаю. Без потери смысла."},
  {n:"02",title:"Вкладываюсь,\nне выполняю",desc:"Мне не всё равно, как это выглядит. Это работа на результат, которым хочется хвастаться."},
  {n:"03",title:"Скорость без\nкомпромиссов",desc:"Не тяну время. Дедлайн — не угроза. Договорённость."},
  {n:"04",title:"Говорю «нет»,\nесли надо",desc:"Если идея плохая — скажу. Важнее сделать круто, чем сделать то, что просят."},
  {n:"05",title:"Стиль,\nкоторый узнают",desc:"Моя работа не теряется в ленте. Её видно. Её пересылают. Вот это результат."},
];
const STEPS = [
  {n:"01",tag:"Старт",title:"Разговор",desc:"Рассказываешь задачу. Слушаю и понимаю глубже, чем ты её сформулировал."},
  {n:"02",tag:"Вектор",title:"Концепция",desc:"Показываю идею. Не финал — направление. Туда или нет."},
  {n:"03",tag:"Работа",title:"Производство",desc:"Делаю. Без исчезновений. Ты видишь прогресс — не ждёшь в темноте."},
  {n:"04",tag:"Финал",title:"Сдача",desc:"Готово. Нужные файлы, нужный формат. И если что-то не так — правим."},
];
const PHRASES = ["Слишком спокойно? Исправим.","◆","Нужно громче? Сделаем.","◆","Нужно, чтобы запомнили? Уже делаю.","◆","Это не шаблон. Это позиция.","◆","Красиво — минимум. Мощно — всегда.","◆","Один человек. Ноль оправданий.","◆","Ёпта, делаем.","◆"];
const TICKER = ["3D / CGI","◆","Интерактив","◆","Сайты","◆","Анимация","◆","Концепты","◆","Ёпта","◆"];
const STATS = [{label:"3D / CGI",pct:96},{label:"Интерактив",pct:91},{label:"Сайты",pct:94},{label:"Анимация",pct:88}];

function SplitTitle({text,className,id}){
  return(
    <span id={id} className={className} aria-label={text}>
      {text.split("").map((c,i)=>(
        <span key={i} className="char" style={{opacity:0}}>
          {c===" "?"\u00A0":c}
        </span>
      ))}
    </span>
  );
}

function StatBars(){
  const ref=useRef(null);
  const done=useRef(false);
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const obs=new IntersectionObserver(([e])=>{
      if(e.isIntersecting&&!done.current){
        done.current=true;
        el.querySelectorAll(".stat-fill").forEach((b,i)=>{
          setTimeout(()=>{b.style.width=b.dataset.pct+"%";},i*130);
        });
      }
    },{threshold:.3});
    obs.observe(el);
    return()=>obs.disconnect();
  },[]);
  return(
    <div className="stat-bar-wrap" ref={ref}>
      {STATS.map(s=>(
        <div className="stat-bar" key={s.label}>
          <span className="stat-label">{s.label}</span>
          <div className="stat-track"><div className="stat-fill" data-pct={s.pct}/></div>
          <span className="stat-num">{s.pct}%</span>
        </div>
      ))}
    </div>
  );
}

function initGSAP(gsap,ST){
  /* hero chars */
  const aC=(id,delay)=>{
    const el=document.getElementById(id); if(!el) return;
    gsap.fromTo(el.querySelectorAll(".char"),
      {y:80,opacity:0,rotateX:-90},
      {y:0,opacity:1,rotateX:0,duration:.9,stagger:.028,ease:"power4.out",delay}
    );
  };
  aC("ht1",.5); aC("ht2",.65); aC("ht3",.8); aC("ht4",.88);
  gsap.fromTo("#hero-label",{opacity:0,y:14},{opacity:1,y:0,duration:.8,delay:.3});
  gsap.fromTo("#hero-sub",{opacity:0,y:20},{opacity:1,y:0,duration:.8,delay:1.1});
  gsap.fromTo("#hero-ctas",{opacity:0,y:20},{opacity:1,y:0,duration:.8,delay:1.3});
  gsap.fromTo("#nav-bar",{y:-20,opacity:0},{y:0,opacity:1,duration:.8,delay:.15});

  /* parallax orbs */
  gsap.to(".orb1",{y:-130,scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:1.8}});
  gsap.to(".orb2",{y:-90,scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:2.2}});
  gsap.to(".orb3",{y:-60,x:40,scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:1.4}});
  gsap.to(".h-counter",{y:-70,opacity:0,scrollTrigger:{trigger:"#hero",start:"20% top",end:"bottom top",scrub:1}});

  /* generic reveal */
  const mkR=(sel,from)=>
    document.querySelectorAll(sel).forEach(el=>
      gsap.fromTo(el,from,{opacity:1,y:0,x:0,duration:1,ease:"power3.out",
        scrollTrigger:{trigger:el,start:"top 86%",toggleActions:"play none none none"}})
    );
  mkR(".r-up",{opacity:0,y:40});
  mkR(".r-l",{opacity:0,x:-38});
  mkR(".r-r",{opacity:0,x:38});

  /* stagger groups */
  const staggerIn=(sel,from,st=0.1)=>
    gsap.fromTo(sel,from,{opacity:1,y:0,x:0,duration:.75,stagger:st,ease:"power3.out",
      scrollTrigger:{trigger:sel,start:"top 82%"}});

  staggerIn(".svc-card",{opacity:0,y:55},.09);
  staggerIn(".case-row",{opacity:0,x:-28},.1);
  staggerIn(".why-item",{opacity:0,y:42},.08);
  staggerIn(".proc-step",{opacity:0,y:48},.12);
  staggerIn(".diff-row",{opacity:0,x:22},.1);

  /* CTA scale */
  gsap.fromTo(".cta-title",{opacity:0,scale:.93,y:30},{opacity:1,scale:1,y:0,duration:1.1,ease:"power4.out",
    scrollTrigger:{trigger:".cta-title",start:"top 80%"}});

  /* statement parallax */
  gsap.to(".statement-txt",{y:-44,scrollTrigger:{trigger:".statement",start:"top bottom",end:"bottom top",scrub:1.5}});

  /* cta orb float */
  gsap.to(".cta-orb",{scale:1.18,duration:6,ease:"sine.inOut",repeat:-1,yoyo:true});
  gsap.to(".cta-orb2",{scale:1.25,duration:8,ease:"sine.inOut",repeat:-1,yoyo:true,delay:2});
}

export default function BarsPro(){
  const [pos,setPos]=useState({x:-200,y:-200});
  const [big,setBig]=useState(false);
  const gsapReady=useRef(false);

  useEffect(()=>{
    const m=e=>setPos({x:e.clientX,y:e.clientY});
    window.addEventListener("mousemove",m);
    return()=>window.removeEventListener("mousemove",m);
  },[]);

  useEffect(()=>{
    const on=()=>setBig(true), off=()=>setBig(false);
    const att=()=>document.querySelectorAll("button,a,.case-row,.svc-card").forEach(el=>{
      el.addEventListener("mouseenter",on); el.addEventListener("mouseleave",off);
    });
    att();
    const ob=new MutationObserver(att);
    ob.observe(document.body,{childList:true,subtree:true});
    return()=>ob.disconnect();
  },[]);

  useEffect(()=>{
    if(gsapReady.current) return;
    gsapReady.current=true;
    const s1=document.createElement("script");
    s1.src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    s1.onload=()=>{
      const s2=document.createElement("script");
      s2.src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js";
      s2.onload=()=>{
        const {gsap,ScrollTrigger}=window;
        gsap.registerPlugin(ScrollTrigger);
        initGSAP(gsap,ScrollTrigger);
      };
      document.head.appendChild(s2);
    };
    document.head.appendChild(s1);
  },[]);

  return(
    <>
      <style>{G}</style>
      <div id="cur" className={big?"big":""} style={{left:pos.x,top:pos.y}}/>

      <nav id="nav-bar">
        <a href="#" className="logo">BARS<b>.</b>PRO</a>
        <ul className="nav-links">
          {["Работы","Услуги","Процесс","Контакт"].map(l=>(
            <li key={l}><a href="#">{l}</a></li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div className="hero-noise"/>
        <div className="orb1"/> <div className="orb2"/> <div className="orb3"/>
        <div className="h-counter">BP</div>
        <div className="hero-cnt">
          <div className="hero-label" id="hero-label">
            Визуальный артист / Разработчик
          </div>
          <h1 className="h-title">
            <SplitTitle text="Пока другие" id="ht1"/><br/>
            <SplitTitle text="делают красиво —" id="ht2" className="ghost"/><br/>
            <SplitTitle text="я делаю " id="ht3"/>
            <SplitTitle text="мощно." id="ht4" className="lime"/>
          </h1>
          <p className="h-sub" id="hero-sub">
            Bars Pro. Один человек — <b>3D, интерактив, сайты, анимации, концепты</b>.
            Когда нужен результат, ёпта — а не процесс.
          </p>
          <div className="hero-ctas" id="hero-ctas">
            <button className="btn-lime">Смотреть работы</button>
            <button className="btn-ghost">Обсудить проект</button>
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {[...TICKER,...TICKER].map((t,i)=>(
            <div className="ticker-item" key={i}>
              {t==="◆"?<span className="tdot">◆</span>:t}
            </div>
          ))}
        </div>
      </div>

      {/* POSITIONING */}
      <section id="pos" className="sec">
        <div className="r-l">
          <div className="sec-tag">Позиционирование</div>
          <h2 className="sec-h">
            Не фрилансер.<br/>
            <span className="ghost">Не агентство.</span><br/>
            <span className="lime">Персонаж.</span>
          </h2>
          <StatBars/>
        </div>
        <div className="pos-r r-r">
          <p>Я — один человек, который умеет то, что обычно умеют <b>целые отделы</b>.</p>
          <p>Не потому что «так рынок требует». А потому что мне важно, как это выглядит. <b>Каждый раз. Ёпта.</b></p>
          <p>Мой стандарт — либо круто, либо никак. Физически не умею сдавать плохую работу.</p>
          <div style={{marginTop:40}}>
            {[
              ["У других — шаблон.","У меня — почерк."],
              ["У других — в срок.","У меня — не стыдно показать."],
              ["У других — 50 проектов.","У меня — каждый как заявление."],
            ].map(([a,b],i)=>(
              <div className="diff-row" key={i}>
                <span className="them">{a}</span>
                <span className="me">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="svc" className="sec">
        <div className="svc-head r-up">
          <div>
            <div className="sec-tag">Что я делаю</div>
            <h2 className="sec-h">
              Инструменты —<br/>
              <span className="ghost">не главное.</span><br/>
              <span className="lime">Результат</span> — да.
            </h2>
          </div>
          <p>От идеи до финального файла. Один человек. Полный контроль над каждым пикселем.</p>
        </div>
        <div className="svc-grid">
          {SERVICES.map(s=>(
            <div className="svc-card" key={s.n}>
              <div className="svc-num">{s.n}</div>
              <div className="svc-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="svc-badge">{s.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PHRASES */}
      <div className="phrases-wrap">
        <div className="phrases-track">
          {[...PHRASES,...PHRASES].map((p,i)=>(
            <div className="phrase-el" key={i}>
              {p==="◆"?<span className="ph-dot">◆</span>:p}
            </div>
          ))}
        </div>
      </div>

      {/* CASES */}
      <section id="cases" className="sec">
        <div className="r-up">
          <div className="sec-tag">Кейсы</div>
          <h2 className="sec-h">Не галерея.<br/><span className="lime">Доказательства.</span></h2>
        </div>
        <div className="cases-list">
          {CASES.map(c=>(
            <div className="case-row" key={c.n}>
              <span className="c-num">{c.n}</span>
              <span className="c-name">{c.name}</span>
              <span className="c-desc">{c.desc}</span>
              <span className="c-type">{c.type}</span>
            </div>
          ))}
        </div>
      </section>

      {/* STATEMENT */}
      <div className="statement">
        <p className="statement-txt r-up">
          Выглядит дорого.<br/>
          <span className="ghost">Потому что</span>{" "}
          <span className="lime">сделано серьёзно.</span>
        </p>
      </div>

      {/* WHY */}
      <section id="why" className="sec">
        <div className="r-up">
          <div className="sec-tag">Почему со мной</div>
          <h2 className="sec-h">
            Можно выбрать <span className="ghost">дешевле.</span><br/>
            Или <span className="lime">правильно.</span>
          </h2>
        </div>
        <div className="why-grid">
          {WHY.map(w=>(
            <div className="why-item" key={w.n}>
              <div className="why-n">{w.n}</div>
              <h3>{w.title.split("\n").map((l,i)=><span key={i}>{l}<br/></span>)}</h3>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="proc" className="sec">
        <div className="r-up">
          <div className="sec-tag">Как я работаю</div>
          <h2 className="sec-h">Просто. Быстро.<br/><span className="lime">Мощно.</span></h2>
        </div>
        <div className="proc-grid">
          {STEPS.map((s,i)=>(
            <div className="proc-step" key={s.n}>
              <div className="proc-bg-num">{s.n}</div>
              <div className="proc-tag">{s.tag}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              {i<STEPS.length-1&&<div className="proc-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta">
        <div className="cta-orb"/> <div className="cta-orb2"/>
        <div className="cta-eyebrow r-up">Готов начать?</div>
        <h2 className="cta-title">
          Ты ищешь кого-то,<br/>
          <span className="ghost">кто сделает</span><br/>
          <span className="lime">по-настоящему?</span>
        </h2>
        <p className="cta-sub r-up">
          Одно сообщение. И через несколько недель у тебя будет то,<br/>
          что люди будут сохранять и пересылать. <b>Ёпта, начнём?</b>
        </p>
        <div className="cta-btns r-up">
          <button className="btn-lime">Написать Bars Pro</button>
          <button className="btn-ghost">Погнали</button>
        </div>
      </section>

      <footer>
        <div className="foot-logo">BARS<b>.</b>PRO</div>
        <p>Визуальный артист. Разработчик. Один человек — весь контроль. © 2025</p>
        <p className="foot-hint">Если дошёл до сюда — точно надо писать.</p>
      </footer>
    </>
  );
}
