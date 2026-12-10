const e="#17120e";function et(s){let a=s>>>0||1;return()=>(a=a*1664525+1013904223>>>0)/4294967296}function tt(s=1,a=14,i=96,n=62,l=.16){const c=et(s),r=[];for(let f=0;f<a*2;f++){const w=f/(a*2)*Math.PI*2-Math.PI/2+(c()-.5)*.12,L=(f%2?n:i)*(1-l/2+c()*l);r.push((Math.cos(w)*L).toFixed(1)+","+(Math.sin(w)*L*.82).toFixed(1))}return r.join(" ")}function U({seed:s=1,spikes:a=14,fill:i="#f5b21a",inner:n="#ffd54f",cls:l=""}={}){const c=tt(s,a),r=tt(s+7,a,70,48,.2);return`<svg class="${l}" viewBox="-110 -100 224 196" preserveAspectRatio="none" aria-hidden="true">
    <polygon points="${c}" transform="translate(7 8)" fill="${e}"/>
    <polygon points="${c}" fill="${i}" stroke="${e}" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="${r}" fill="${n}" opacity=".85"/>
  </svg>`}function Mt(s){const a=s.length,i=l=>l.toFixed(1);let n=`M${i(s[0][0])} ${i(s[0][1])}`;for(let l=0;l<a;l++){const c=s[(l-1+a)%a],r=s[l],f=s[(l+1)%a],w=s[(l+2)%a];n+=`C${i(r[0]+(f[0]-c[0])/6)} ${i(r[1]+(f[1]-c[1])/6)} ${i(f[0]-(w[0]-r[0])/6)} ${i(f[1]-(w[1]-r[1])/6)} ${i(f[0])} ${i(f[1])}`}return n+"Z"}function ut(s,a,i,n,l,c=34,r=.07){const f=et(l),w=[];for(let L=0;L<c;L++){const $=L/c*Math.PI*2,_=(1+.09*Math.sin($*2+.6)+.06*Math.sin($*3+1.9))*(1+(L%2?-r:r*.4)+(f()-.5)*r);w.push([s+Math.cos($)*i*_,a+Math.sin($)*n*_])}return Mt(w)}const dt=ut(50,33,45,25,9),yt=ut(46,28,33,15,4,24,.09);let ft="";{const s=et(77);for(let a=0;a<26;a++){const i=s()*Math.PI*2,n=Math.sqrt(s()),l=50+Math.cos(i)*38*n,c=34+Math.sin(i)*19*n;ft+=`<circle cx="${l.toFixed(1)}" cy="${c.toFixed(1)}" r="${(1.1+s()*1.9).toFixed(1)}" fill="${s()<.6?"#b45a12":"#ffe2a0"}"/>`}}const st=(s="")=>`<svg class="${s}" viewBox="0 0 100 66" aria-hidden="true">
  <path d="${dt}" fill="${e}" transform="translate(3 4)"/>
  <path d="${dt}" fill="#e3801f" stroke="${e}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="${yt}" fill="#f5a83a"/>
  <path d="M22 22C30 15 44 13 56 15" fill="none" stroke="#ffd98a" stroke-width="3.5" stroke-linecap="round"/>
  ${ft}
</svg>`,Lt=(s="")=>`<svg class="${s}" viewBox="0 0 64 42" aria-hidden="true">
  <path d="M5 7A27 27 0 0 0 59 7Z" fill="${e}" transform="translate(3 4)"/>
  <path d="M5 7A27 27 0 0 0 59 7Z" fill="#ffd21f" stroke="${e}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M12 9A20 20 0 0 0 52 9Z" fill="#fff3a6"/>
  <g stroke="#f0b400" stroke-width="2.6" stroke-linecap="round"><path d="M32 9L32 28"/><path d="M32 9L18 22"/><path d="M32 9L46 22"/></g>
</svg>`,z=(s=!1)=>`<svg class="st-tray${s?" is-x":""}" viewBox="0 0 60 40" aria-hidden="true">
  <rect x="5" y="6" width="52" height="31" rx="7" fill="${e}"/>
  <rect x="2" y="3" width="52" height="31" rx="7" fill="#d5dde8" stroke="${e}" stroke-width="3.5"/>
  <rect x="8" y="9" width="40" height="19" rx="4" fill="#f4f7fb" stroke="#8d9bb0" stroke-width="2"/>
  <g class="st-tray__food">
    <path d="M12 21C10 15 16 12 21 13C26 11 31 13 32 17C33 23 27 25 22 24C17 26 13 25 12 21Z" fill="#e9962b" stroke="${e}" stroke-width="2.2"/>
    <circle cx="38" cy="16" r="4" fill="#ffe066" stroke="${e}" stroke-width="2"/>
    <circle cx="42" cy="22" r="3.4" fill="#ffe066" stroke="${e}" stroke-width="2"/>
  </g>
  <g class="st-tray__x" stroke-linecap="round">
    <path d="M12 6L48 32M48 6L12 32" stroke="${e}" stroke-width="10"/>
    <path d="M12 6L48 32M48 6L12 32" stroke="#e23b2e" stroke-width="5.5"/>
  </g>
</svg>`,Ct=()=>`<svg class="st-lock" viewBox="0 0 40 46" aria-hidden="true">
  <path d="M11 20V14a9 9 0 0 1 18 0v6" fill="none" stroke="${e}" stroke-width="5"/>
  <rect x="5" y="19" width="30" height="24" rx="5" fill="#9aa3b0" stroke="${e}" stroke-width="4"/>
  <circle cx="20" cy="30" r="3.5" fill="${e}"/><path d="M20 31v6" stroke="${e}" stroke-width="3.5" stroke-linecap="round"/>
</svg>`,ht=s=>`<svg viewBox="0 0 48 48" aria-hidden="true">
  <path d="M8 18h8l11-9v30l-11-9H8z" fill="#fff" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
  ${s?'<path d="M32 18l10 12M42 18L32 30" stroke="#e23b2e" stroke-width="4.5" stroke-linecap="round"/>':`<path d="M32 17c4 4 4 10 0 14M37 12c7 7 7 17 0 24" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>`}
</svg>`,St=()=>`<svg viewBox="0 0 40 40" aria-hidden="true">
  <rect x="9" y="8" width="8" height="24" rx="2" fill="#fff" stroke="${e}" stroke-width="3"/>
  <rect x="23" y="8" width="8" height="24" rx="2" fill="#fff" stroke="${e}" stroke-width="3"/>
</svg>`,Et=(s="")=>`<svg class="${s}" viewBox="0 0 100 100" aria-hidden="true">
  <polygon points="50,6 62,36 95,38 69,59 78,93 50,74 22,93 31,59 5,38 38,36" transform="translate(4 5)" fill="${e}"/>
  <polygon points="50,6 62,36 95,38 69,59 78,93 50,74 22,93 31,59 5,38 38,36" stroke="${e}" stroke-width="6" stroke-linejoin="round" class="st-star__fill"/>
  <path d="M40 40L50 16L56 34Z" fill="#fff" opacity=".55" class="st-star__hi"/>
</svg>`,pt=(s=!1)=>{let a="";for(let i=0;i<6;i++){const n=(200+i*26)*Math.PI/180,l=50+Math.cos(n)*34,c=52+Math.sin(n)*40,r=200+i*26+90+25;a+=`<ellipse cx="${l.toFixed(1)}" cy="${(100-c).toFixed(1)}" rx="6" ry="12" transform="rotate(${-r} ${l.toFixed(1)} ${(100-c).toFixed(1)})" fill="#f5b21a" stroke="${e}" stroke-width="3"/>`}return`<svg class="st-laurel" viewBox="0 0 60 100" aria-hidden="true"${s?' style="transform:scaleX(-1)"':""}>
    <path d="M26 92C10 70 10 32 26 10" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
    <g transform="translate(-24 0)">${a}</g>
  </svg>`};function Pt(s){switch(s){case"hazard":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <rect x="6" y="6" width="32" height="32" rx="7" fill="#2f6fd6" stroke="${e}" stroke-width="4"/>
      <circle cx="22" cy="22" r="13" fill="none" stroke="#e23b2e" stroke-width="5"/>
      <path d="M13 13L31 31" stroke="#e23b2e" stroke-width="5" stroke-linecap="round"/></svg>`;case"power":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#f5b21a" stroke="${e}" stroke-width="4"/>
      <path d="M25 7L13 25h9l-3 12 12-18h-9z" fill="#fff" stroke="${e}" stroke-width="3" stroke-linejoin="round"/></svg>`;case"boss":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="18" fill="#e9962b" stroke="${e}" stroke-width="4"/>
      <circle cx="22" cy="22" r="13" fill="#ffd966"/>
      <g fill="#e23b2e" stroke="${e}" stroke-width="2"><circle cx="16" cy="17" r="3.5"/><circle cx="27" cy="15" r="3"/><circle cx="25" cy="27" r="3.5"/><circle cx="15" cy="27" r="2.6"/></g></svg>`;case"speed":return`<svg viewBox="0 0 44 44" aria-hidden="true">
      <path d="M6 14h16M3 22h22M6 30h16" stroke="${e}" stroke-width="4" stroke-linecap="round"/>
      <path d="M26 10l14 12-14 12z" fill="#e23b2e" stroke="${e}" stroke-width="3.5" stroke-linejoin="round"/></svg>`;default:return st("st-ico-food")}}const Y="-7 -6 134 92",J={swipe:()=>`<svg viewBox="${Y}" aria-hidden="true">
    <g transform="translate(6 18) rotate(-12 26 22)"><path d="M4 26C1 14 14 6 26 8C34 6 40 9 42 14L32 40C22 44 8 40 4 26Z" fill="#e9962b" stroke="${e}" stroke-width="4" stroke-linejoin="round"/><path d="M42 14L32 40" stroke="#fbe9c6" stroke-width="3"/></g>
    <g transform="translate(58 8) rotate(10 26 22)"><path d="M10 8C20 2 40 4 48 14C56 26 46 40 32 40C22 42 14 40 4 34Z" fill="#e9962b" stroke="${e}" stroke-width="4" stroke-linejoin="round"/><path d="M10 8L4 34" stroke="#fbe9c6" stroke-width="3"/></g>
    <path d="M4 70C40 56 80 34 116 8" fill="none" stroke="${e}" stroke-width="9" stroke-linecap="round"/>
    <path d="M4 70C40 56 80 34 116 8" fill="none" stroke="#f5b21a" stroke-width="5" stroke-linecap="round"/>
    <path d="M30 60C56 48 84 30 112 10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,combo:()=>`<svg viewBox="${Y}" aria-hidden="true">
    <polygon points="${tt(5,10,40,26)}" transform="translate(88 24) scale(.8)" fill="#e23b2e" stroke="${e}" stroke-width="5"/>
    <text x="88" y="30" text-anchor="middle" font-family="Impact,Haettenschweiler,'Arial Narrow Bold','HelveticaNeue-CondensedBlack','Avenir Next Condensed',sans-serif" font-weight="900" font-size="17" fill="#fff" stroke="${e}" stroke-width="1">x3</text>
    <circle cx="20" cy="56" r="12" fill="#ffd21f" stroke="${e}" stroke-width="4"/>
    <circle cx="46" cy="46" r="12" fill="#f0c27a" stroke="${e}" stroke-width="4"/><path d="M40 42q6 4 12 0" stroke="${e}" stroke-width="2.5" fill="none"/>
    <path d="M60 62c-2-8 6-12 12-11 6-2 12 2 11 8-1 7-8 8-12 7-6 2-10 0-11-4z" fill="#e9962b" stroke="${e}" stroke-width="4"/>
    <path d="M4 72L104 36" stroke="${e}" stroke-width="8" stroke-linecap="round"/>
    <path d="M4 72L104 36" stroke="#f5b21a" stroke-width="4" stroke-linecap="round"/></svg>`,hazard:()=>`<svg viewBox="${Y}" aria-hidden="true">
    <rect x="10" y="16" width="44" height="50" rx="8" fill="#2f6fd6" stroke="${e}" stroke-width="4" transform="rotate(-8 32 41)"/>
    <circle cx="32" cy="41" r="13" fill="#fff" stroke="${e}" stroke-width="3" transform="rotate(-8 32 41)"/>
    <path d="M32 33v9l6 4" stroke="${e}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M70 22c10-10 26-6 30 6 6 16-6 34-20 40-6 2-10-2-8-6 8-10 10-22 4-30-4-6-10-6-6-10z" fill="#e23b2e" stroke="${e}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M76 18c-2-6 2-12 8-12" stroke="#2f9e44" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="40" r="34" fill="none" stroke="${e}" stroke-width="9"/>
    <circle cx="60" cy="40" r="34" fill="none" stroke="#e23b2e" stroke-width="5"/>
    <path d="M36 16L84 64" stroke="${e}" stroke-width="9" stroke-linecap="round"/>
    <path d="M36 16L84 64" stroke="#e23b2e" stroke-width="5" stroke-linecap="round"/></svg>`},B=[{id:"mensa",title:"STEOP",place:"Mensa",tagline:"Mittwoch ist Schnitzeltag",news:[["food","Schnitzel & Co."],["hazard","Pausenuhr"]]},{id:"spar",title:"CBK",place:"SPAR im D2",tagline:"Sparieren",news:[["hazard","Scanner"],["power","-25 % = DOPPELT"]]},{id:"bib",title:"SBWL",place:"Bib-Pause",tagline:"Nur kurz Kaffee",news:[["hazard","MacBook"],["power","Espresso = ZEITLUPE"]]},{id:"spritzer",title:"Prüfungswoche",place:"Spritzerstand",tagline:"Nur ein Spritzer",news:[["hazard","Wecker"],["power","HAPPY HOUR"]]},{id:"pizza",title:"Gruppenabgabe",place:"Pizzeria",tagline:"Wer macht die Einleitung?",news:[["hazard","Chili"],["boss","Riesenpizza: 8 Schnitte"]]},{id:"ball",title:"Sponsion",place:"WU Ball",tagline:"Alles Walzer!",news:[["hazard","Kronleuchter"],["power","Feuerwerk"]]},{id:"endlos",title:"Prüfungswoche ∞",place:"Campus-Tour",tagline:"Nächste Station: Überraschung",news:[["food","7 Stationen"],["boss","Riesenpizza-Besuch"],["speed","Immer schneller"]]}],Z=["Ersti","STEOP-Überlebende:r","Im CBK gefangen","SBWL-Held:in","Mensa-Legende","Sponsion!"],zt={rabatt:"DOPPELT!",double:"DOPPELT!",espresso:"ZEITLUPE!",slowmo:"ZEITLUPE!",happyhour:"HAPPY HOUR!",frenzy:"HAPPY HOUR!",feuerwerk:"FEUERWERK!"},Tt=["food","hazard","power","boss","speed"],g=s=>String(s??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a]),T=s=>Math.round(+s||0).toLocaleString("de-AT"),Bt=s=>s.replace(/(Prüfungs|Gruppen)(?=[a-zäöü])/g,"$1­"),j=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function Q(s){let a=0;if(typeof s=="number")a=s;else if(typeof s=="string")a=Math.max(0,B.findIndex(r=>r.id===s));else if(s&&typeof s=="object"){const r=B.findIndex(f=>f.id===s.id);r>=0?a=r:Number.isFinite(s.num??s.number??s.n)?a=(s.num??s.number??s.n)-1:Number.isFinite(s.index)&&(a=s.index)}a=Math.min(B.length-1,Math.max(0,a|0));const i=B[a],n=s&&typeof s=="object"?s:{};let l=i.news;const c=n.news||n.newItems||n.new;return Array.isArray(c)&&c.length&&(l=c.map(r=>Array.isArray(r)?r:[r.kind||"food",r.label||r.name||r.type||""])),{i:a,num:a+1,id:n.id||i.id,title:n.title||i.title,place:n.place||i.place,tagline:(n.tagline||i.tagline).replace(/^["„“]+|["“”]+$/g,""),news:l}}function At(s,a){const i=Z.indexOf(s);return i>=0?i:Math.max(0,Math.min(Z.length-1,Math.floor((+a||0)/400)))}const x=(s,a,i="st-btn--gold",n="")=>`<button type="button" class="st-btn ${i}" data-act="${s}" ${n}><span>${a}</span></button>`;function Ht(s,a={}){const i=a,n=document.createElement("div");n.className="stui",getComputedStyle(s).position==="static"&&n.classList.add("stui--fixed"),s.style.pointerEvents="none",s.appendChild(n);let l={unlocked:1,best:{},muted:!1},c=!1,r=null,f=null,w=null,L=0;const $=(t,o="")=>{const d=document.createElement("section");return d.className="st-screen "+t,d.innerHTML=o,n.appendChild(d),d},N=$("st-hud",`
    <div class="st-hud__top">
      <div class="st-score"><span class="st-score__ico">${st()}</span><b class="st-score__n">0</b></div>
      <div class="st-combo" aria-hidden="true"></div>
      <div class="st-trays">${z()}${z()}${z()}</div>
    </div>
    <div class="st-hud__row">
      <div class="st-prog">
        <span class="st-prog__title"></span>
        <div class="st-prog__bar"><i class="st-prog__fill"></i><b class="st-prog__txt">0 / 0</b></div>
      </div>
      <button type="button" class="st-icon-btn st-pausebtn" data-act="pause" aria-label="Pause">${St()}</button>
    </div>
    <div class="st-power" hidden>
      <svg class="st-power__ring" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="#0d3b8c" stroke="#17120e" stroke-width="7"/>
        <circle class="st-power__arc" cx="50" cy="50" r="42" fill="none" stroke="#f5b21a" stroke-width="9" stroke-dasharray="263.9" stroke-dashoffset="0" transform="rotate(-90 50 50)"/>
      </svg>
      <span class="st-power__txt"></span>
    </div>
    <div class="st-station" aria-hidden="true"></div>`),_=t=>N.querySelector(t),A=_(".st-station");let W="";const it=_(".st-score__n"),at=_(".st-prog__title"),vt=_(".st-prog__fill"),kt=_(".st-prog__txt"),bt=[...N.querySelectorAll(".st-tray")],q=_(".st-power"),$t=_(".st-power__arc"),mt=_(".st-power__txt"),nt=_(".st-combo"),E=$("st-menu st-veil"),R=$("st-intro"),ot=$("st-modal st-veil",`
    <div class="st-card st-card--pause">
      <div class="st-title st-title--blue">PAUSE</div>
      <div class="st-stack">${x("resume","Weiter")}${x("retry","Neu starten","st-btn--blue")}${x("menu","Menü","st-btn--paper")}</div>
    </div>`),D=$("st-modal st-veil"),G=$("st-modal st-veil st-veil--red"),K=$("st-modal st-veil"),X=$("st-modal st-veil",`
    <div class="st-card st-card--how">
      <div class="st-title st-title--blue st-title--sm">SO GEHT'S</div>
      <div class="st-panels">
        <div class="st-panel"><div class="st-panel__art">${J.swipe()}</div><p><b>Wischen</b> = schneiden</p></div>
        <div class="st-panel st-panel--b"><div class="st-panel__art">${J.combo()}</div><p><b>3 auf einmal</b> = COMBO</p></div>
        <div class="st-panel st-panel--c"><div class="st-panel__art">${J.hazard()}</div><p><b>Blaues und Rotes</b> nicht schneiden!</p></div>
      </div>
      <div class="st-strikes-line"><span class="st-trays st-trays--sm">${z(!0)}${z(!0)}${z(!0)}</span><p>3 Fehlversuche = durchgefallen</p></div>
      ${x("howok","Alles klar")}
    </div>`),rt=[N,E,R,ot,D,G,K,X];function M(...t){for(const o of rt)o.classList.toggle("is-on",t.includes(o))}function gt(){const t=Math.max(1,Math.min(B.length,l.unlocked|0||1)),o=B[t-1],d=B.map((b,u)=>{const H=u<t,I=l.best?.[b.id];return`<button type="button" class="st-lvl${H?"":" is-locked"}${u===t-1?" is-cur":""}" data-act="level" data-i="${u}" ${H?"":'aria-disabled="true"'}>
        <span class="st-lvl__num">${u+1}</span>
        <span class="st-lvl__title${b.title.length>9?" is-long":""}">${Bt(g(b.title))}</span>
        <span class="st-lvl__place">${g(b.place)}</span>
        ${H?`<span class="st-lvl__best">${I?"★ "+T(I):"Neu!"}</span>`:`<span class="st-lvl__lock">${Ct()}<small>Erst Level ${u} schaffen</small></span>`}
      </button>`}).join("");E.innerHTML=`
      <button type="button" class="st-icon-btn st-mute" data-act="mute" aria-label="Ton an/aus">${ht(c)}</button>
      <div class="st-menu__in">
        <header class="st-logo">
          ${U({seed:3,spikes:15,cls:"st-logo__burst"})}
          <span class="st-logo__food">${st("st-logo__schnitzel")}${Lt("st-logo__lemon")}</span>
          <h1 class="st-logo__word" aria-label="Schnitzeltag">SCHNITZELTAG</h1>
          <div class="st-ribbon">Mittwoch in der Mensa</div>
        </header>
        <button type="button" class="st-btn st-btn--gold st-btn--xl" data-act="play"><span>SPIELEN<small>Level ${t} · ${g(o.title)}</small></span></button>
        <div class="st-levels">
          <div class="st-strip" role="list">${d}</div>
          <div class="st-dots" aria-hidden="true">${B.map(()=>"<i></i>").join("")}</div>
        </div>
        <div class="st-menu__row">${x("howto","So geht's","st-btn--blue st-btn--sm")}</div>
      </div>
      <footer class="st-foot"><span>Campus WU</span></footer>`;const p=E.querySelector(".st-strip"),k=E.querySelector(".st-levels"),h=[...E.querySelectorAll(".st-dots i")],y=[...p.children],S=y[t-1],m=()=>{const b=p.scrollLeft,u=b+p.clientWidth;let H=!0;y.forEach((I,F)=>{const ct=I.offsetLeft>=b-2&&I.offsetLeft+I.offsetWidth<=u+2;ct||(H=!1),h[F]?.classList.toggle("is-in",ct)}),k.classList.toggle("is-all",H)},P=()=>{S&&(p.scrollLeft=Math.max(0,S.offsetLeft-(p.clientWidth-S.offsetWidth)/2)),m()};p.addEventListener("scroll",m,{passive:!0}),P(),requestAnimationFrame(P),V?.disconnect(),V=typeof ResizeObserver=="function"?new ResizeObserver(m):null,V?.observe(p)}let V=null;const O=(t,o)=>`<div class="st-stat"><span>${t}</span><b>${o}</b></div>`;function wt(t){const o=Math.max(1,Math.min(3,t.stars|0||1)),d=Q(t.level),p=[0,1,2].map(k=>`<span class="st-star${k<o?" is-on":""}" style="--d:${.35+k*.28}s">${Et()}</span>`).join("");D.innerHTML=`
      <div class="st-card st-card--done st-card--split">
        <div class="st-card__a">
        <div class="st-burst-title">${U({seed:11,spikes:14})}<span>GESCHAFFT!</span></div>
        <div class="st-sub">Level ${d.num} · ${g(d.title)}</div>
        <div class="st-stars">${p}</div>
        </div><div class="st-card__b">
        <div class="st-stats">
          ${O("Punkte",T(t.score))}${O("Geschnitten",T(t.cut))}
          ${O("Beste Combo","x"+T(t.bestCombo))}${O("Treffer",Math.round((+t.accuracy01||0)*100)+" %")}
        </div>
        ${t.unlockedText?`<div class="st-unlock"><span>NEU</span>${g(t.unlockedText)}</div>`:""}
        <div class="st-stack">${x("next",(t.isLast,"WEITER"))}${x("retry","Nochmal","st-btn--blue st-btn--sm")}</div>
        </div>
      </div>`}function _t(t){G.innerHTML=`
      <div class="st-card st-card--over st-card--split">
        <div class="st-card__a">
        <div class="st-burst-title st-burst-title--red">${U({seed:21,spikes:16,fill:"#e23b2e",inner:"#ff6a4d"})}<span>DURCHGEFALLEN!</span></div>
        <div class="st-trays st-trays--mid">${z(!0)}${z(!0)}${z(!0)}</div>
        <p class="st-line">3 Fehlversuche. Nächster Antritt?</p>
        </div><div class="st-card__b">
        <div class="st-bigscore"><b>${T(t.score)}</b><span>Punkte</span></div>
        ${t.stations>0?`<div class="st-tourstat"><b>${T(t.stations)}</b> ${t.stations===1?"Station":"Stationen"} besucht</div>`:""}
        <div class="st-stack">${x("retry","NOCHMAL")}${x("menu","Menü","st-btn--blue st-btn--sm")}</div>
        </div>
      </div>`}function xt(t){const o=t.total??t.score,d=At(t.rank,o),p=t.rank||Z[d],k=Z.map((h,y)=>`<i class="${y<=d?"is-on":""}" title="${g(h)}"></i>`).join("");K.innerHTML=`
      <div class="st-card st-card--result st-card--split">
        <div class="st-card__a">
        <div class="st-burst-title st-burst-title--mz">${U({seed:31,spikes:15})}<span>Mahlzeit!</span></div>
        <div class="st-total">${pt()}<div><b>${T(o)}</b><span>Punkte</span></div>${pt(!0)}</div>
        <div class="st-rank"><span>${g(p)}</span></div>
        <div class="st-pips" aria-hidden="true">${k}</div>
        </div><div class="st-card__b">
        <p class="st-queue">Warteschlange: Platz 19</p>
        <div class="st-stack">${x("share","In Story teilen")}${x("restart","Nochmal von vorn","st-btn--blue st-btn--sm")}${x("menu","Menü","st-btn--paper st-btn--sm")}</div>
        </div>
      </div>`}function C(){clearTimeout(L),R.classList.remove("is-on","is-play");const t=w;w=null,t&&t()}n.addEventListener("click",t=>{const o=t.target.closest("[data-act]");if(!o||!n.contains(o))return;switch(i.onTap?.(),o.dataset.act){case"play":i.onPlay?.(Math.max(0,Math.min(B.length,l.unlocked|0||1)-1));break;case"level":{if(o.classList.contains("is-locked")){j()||o.animate?.([{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}],{duration:260});break}i.onPlay?.(+o.dataset.i);break}case"mute":c=!c,o.innerHTML=ht(c),o.classList.toggle("is-muted",c),i.onMute?.(c);break;case"howto":f=E,M(X);break;case"howok":f?(M(f),f=null):M();break;case"pause":i.onPause?.();break;case"resume":i.onResume?.();break;case"retry":i.onRetry?.();break;case"menu":i.onMenu?.();break;case"next":i.onNext?.();break;case"restart":i.onPlay?.(0);break;case"share":i.onShare?.(r);break}}),n.addEventListener("contextmenu",t=>{t.target.closest(".stui .st-screen")&&t.preventDefault()});const v={score:-1,strikes:-1,progress:-1,goal:-1,power:"",left:-1,combo:-1,fill:-2},lt={root:n,showMenu(t={}){C(),l={unlocked:1,best:{},total:0,muted:!1,...t},c=!!l.muted,gt(),M(E)},showLevelIntro(t,o={}){C(),W="",A.classList.remove("is-play");const d=Q(t),p=d.news.filter(h=>h&&h[1]).slice(0,3).map(([h,y])=>`<span class="st-chip st-chip--${Tt.includes(h)?h:"food"}">${Pt(h)}<span>${g(y)}</span></span>`).join("");R.innerHTML=`
        <div class="st-intro__lines" aria-hidden="true"></div>
        <div class="st-intro__band">
          <div class="st-intro__lvl"><span>LEVEL ${d.num}</span></div>
          <div class="st-intro__title${d.title.length>9?" is-long":""}">${g(d.title)}</div>
          <div class="st-intro__place">${g(d.place)}</div>
          <div class="st-intro__tag">„${g(d.tagline)}“</div>
          ${p?`<div class="st-intro__new"><b>NEU</b>${p}</div>`:""}
        </div>`;const k=R.querySelector(".st-intro__title");if(k?.firstChild){const h=document.createRange();h.selectNodeContents(k);const y=n.getBoundingClientRect().width/(n.clientWidth||1)||1,S=h.getBoundingClientRect().width/y*1.06,m=Math.min(k.clientWidth,n.clientWidth-24);if(S>m&&m>0){const P=parseFloat(getComputedStyle(k).fontSize);k.style.fontSize=Math.floor(P*m/S)+"px"}}for(const h of rt)h!==N&&h.classList.remove("is-on");return R.classList.add("is-on"),R.offsetWidth,R.classList.add("is-play"),new Promise(h=>{w=h,o.hold||(L=setTimeout(C,1600))})},showHud(t){C();const o=Q(t);at.textContent=o.id==="endlos"&&W?W:`${o.num} · ${o.title}`,M(N);for(const d in v)v[d]=d==="power"?"":-1;lt.updateHud({score:0,strikes:0,combo:0,progress:0,goal:0,power:null})},showStation(t={}){const o=t.colors||{},d=t.special==="boss"?"RIESENPIZZA-BESUCH!":t.special==="happy"?"HAPPY HOUR!":"";W=`∞ · Station ${t.n|0||1} · ${t.place||""}`,at.textContent=W,A.style.setProperty("--st-top",o.top||"#2f6fd6"),A.style.setProperty("--st-bot",o.bottom||"#17120e"),A.innerHTML=`
        <div class="st-station__band">
          <div class="st-station__tag"><span>STATION ${t.n|0||1}</span></div>
          <div class="st-station__place">${g(t.place)}</div>
          ${d?`<div class="st-station__special">${d}</div>`:t.tagline?`<div class="st-station__line">„${g(t.tagline)}“</div>`:""}
          ${t.bonus>0?`<b class="st-station__bonus">+${T(t.bonus)}</b>`:""}
        </div>`;const p=A.querySelector(".st-station__place");p&&String(t.place||"").length>9&&p.classList.add("is-long"),A.classList.remove("is-play"),A.offsetWidth,A.classList.add("is-play")},updateHud({score:t=0,strikes:o=0,combo:d=0,progress:p=0,goal:k=0,power:h=null,fill01:y=null}={}){if(t!==v.score){const u=t>v.score&&v.score>=0;v.score=t,it.textContent=T(t),u&&!j()&&it.animate?.([{transform:"scale(1.45) rotate(-6deg)"},{transform:"scale(1)"}],{duration:220,easing:"cubic-bezier(.2,1.6,.4,1)"})}const S=Math.max(0,Math.min(3,o|0));S!==v.strikes&&(bt.forEach((u,H)=>{const I=u.classList.contains("is-x"),F=H<S;u.classList.toggle("is-x",F),F&&!I&&v.strikes>=0&&!j()&&u.animate?.([{transform:"scale(1.5) rotate(-12deg)"},{transform:"scale(1)"}],{duration:300,easing:"cubic-bezier(.2,1.6,.4,1)"})}),v.strikes=S);const m=d|0;m!==v.combo&&(v.combo=m,nt.textContent=m>=3?`COMBO x${m}`:"",nt.classList.toggle("is-on",m>=3));const P=y==null?-1:Math.round(Math.max(0,Math.min(1,+y||0))*100)/100;if(p!==v.progress||k!==v.goal||P!==v.fill){v.progress=p,v.goal=k,v.fill=P;const u=P>=0&&!(k>0)?P:k>0?Math.max(0,Math.min(1,p/k)):0;vt.style.transform=`scaleX(${u})`,kt.textContent=k>0?`${p|0} / ${k|0}`:`${p|0}`}const b=h?String(h.name||""):"";if(b!==v.power&&(v.power=b,q.hidden=!h,h)){const u=zt[b.toLowerCase()]||(b.toUpperCase().endsWith("!")?b.toUpperCase():b.toUpperCase()+"!");mt.textContent=u,q.classList.toggle("is-long",u.length>9),j()||q.animate?.([{transform:"scale(.3) rotate(-30deg)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:260,easing:"cubic-bezier(.2,1.6,.4,1)"})}if(h){const u=Math.round(Math.max(0,Math.min(1,+h.left01||0))*200)/200;u!==v.left&&(v.left=u,$t.setAttribute("stroke-dashoffset",(263.9*(1-u)).toFixed(1)))}},showPause(){C(),M(N,ot)},showLevelDone(t={}){C(),r=t,wt(t),M(D)},showGameOver(t={}){C(),r=t,_t(t),M(G)},showResult(t={}){C(),r=t,xt(t),M(K)},showHowTo(){C(),f=E.classList.contains("is-on")?E:null,M(X)},hideAll(){C(),M()}};return lt}export{B as LEVELS,Z as RANKS,Ht as createUI,Ht as default};
