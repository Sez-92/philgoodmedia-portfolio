const $=s=>document.querySelector(s)
const projects=[
 {id:'bean',name:'Bean There',type:'Brand Design · Packaging',pos:[18.7,48.6,25.9,-12],title:'Kaffee nach Farbe.',desc:'Terrakotta für Morning Glory, Oliv für Sunny Blend und Espresso für Dark Side. Die geschwungene Wortmarke verbindet die drei Sorten. Auf der Cap reicht das gestickte B.',note:'Freies Markenkonzept für Specialty Coffee',photos:[['b-000.jpg','Die drei Kaffeeröstungen von Bean There'],['b-001.jpg','Typografie auf dem olivgrünen Kaffeebeutel'],['b-002.jpg','Gesticktes B auf einer Cap'],['b-004.jpg','Becher unter der Siebträgermaschine'],['b-003.jpg','Detail der bedruckten Kraftpapiertüte']]},
 {id:'gluten',name:'Glutenfry',type:'Food Branding · Print',pos:[82.4,48.7,19.1,11],title:'Null Weizen.',desc:'Das kleine Maskottchen schaut hinter dem GF hervor. Zusammen mit den orangefarbenen Konturen macht es den glutenfreien Imbiss auf der Tüte und auf dem Tisch wiedererkennbar.',photos:[['gf_brand.png','Glutenfry mit Pommes, Burger und Waffeln'],['g3.webp','Tragetasche mit Glutenfry-Branding']]},
 {id:'frueh',name:'Frühschicht',type:'Branding · Packaging · Interior',pos:[50.8,45.1,38,5],title:'Brot. Butter. Revier.',desc:'Wenn im Revier die erste Schicht beginnt, ist das Brot schon fertig. Die runden Buchstaben und das tiefe Rot ziehen sich vom Ladenschild bis zum Kaffeebecher durch die Bäckerei.',note:'Freies Konzept für eine Bäckerei im Ruhrgebiet',photos:[['fruehschicht/01-storefront.jpg','Fassade mit rotem Frühschicht-Schild'],['fruehschicht/03-cups.jpg','Zwei Kaffeebecher im Sonnenlicht'],['fruehschicht/02-interior.jpg','Innenraum der Bäckerei'],['fruehschicht/04-bag.jpg','Gebäcktüte von Frühschicht']]},
 {id:'sport',name:'Vereinssport',type:'Social Media Design',pos:[18.8,65.4,28.2,9],title:'Heimspiel.',desc:'Ein Spieltag, drei Momente. Wer spielt heute? Wer hat getroffen? Wie ging es aus? Für jeden Anlass bekommt das Social-Team eine Vorlage in den Vereinsfarben.',note:'Freie Entwürfe für Herten 07, Westfalia Langenbochum und Hochlar 28. Keine offiziellen Vereinsposts. Fotos von Ben Weber, Maximilian Müller und Elin Tabitha sowie weiteren Fotografen auf Unsplash.',photos:[['vereinssport/hero_vereinssport_1920x1080.jpg','Entwürfe für drei Vereine im Ruhrgebiet'],['vereinssport/herten07_spieltag.jpg','Herten 07 – Spieltag'],['vereinssport/langenbochum_ergebnis.jpg','Langenbochum – Ergebnis'],['vereinssport/hochlar28_tor.jpg','Hochlar 28 – Tor']]},
 {id:'posters',name:'Poster',type:'Plakat · Collage · Editorial',pos:[50.2,55.8,26.5,-5],title:'An der Wand.',desc:'Bei „Head in the Clouds“ ersetzt eine Wolke den Kopf. Auf dem Rarámuri-Plakat gibt die wiederholte Schrift den Laufrhythmus vor. Eine Auswahl meiner Plakate und Cover.',photos:[['clouds.webp','Head in the Clouds'],['run.webp','Rarámuri – Die, die schnell laufen'],['chill.webp','CHILL no. 1 – Cover'],['boot.webp','Bootshaus – Pfingst Festival']]},
 {id:'cali',name:'Cali Couture',type:'Streetwear · Art Direction',pos:[50,66,34,-6],title:'Vom Reck auf die Straße.',desc:'Cali Couture ist mein eigenes Streetwear-Projekt. Die Idee kommt aus dem Calisthenics. Vorn sitzt das kleine Logo auf der Brust. Auf dem Rücken bekommt das Motiv die ganze Fläche.',note:'Eigene Marke · Entwürfe für Shirts und Hoodies',photos:[['c1.webp','Brauner Hoodie im Revier bei Dämmerung'],['c3.webp','Cali Couture – Rückenprint des Hoodies'],['c0.webp','Oversize-Shirt mit kleiner Wortmarke'],['c2.webp','Rückseite mit verschlungenem Signet']]},
 {id:'kontakt',name:'Kontakt',type:'Projekt anfragen',pos:[81.5,65.2,28,-11]}
]
const cases=projects.slice(0,-1)
const home=$('#start'),page=$('#page'),left=$('#left'),right=$('#right'),sign=$('#sign'),zoom=$('#zoom')
const indexLabel=left.innerHTML,infoLabel=right.innerHTML
let current='',initial=true
$('#board').innerHTML=projects.map(({pos:[x,y,w,r],name,id},i)=>`<a href="#${id}" class="tag" aria-label="${name}" style="--art:url(${id}.svg);--x:${x}%;--y:${y}%;--w:${w}%;--r:${r}deg;--delay:${[.13,.26,0,.62,.77,.44,.94][i]}s;--dx:${i%2?-1:1}55vw"><span class="face"><img src="${id}.svg" alt="" draggable="false"></span><span class="curl" aria-hidden="true"><span class="back"></span></span></a>`).join('')
const still=matchMedia('(prefers-reduced-motion: reduce)')
$('#stage').onpointermove=e=>{
 if(still.matches||e.pointerType!=='mouse')return
 sign.style.setProperty('--tx',3*(e.clientX/innerWidth-.5)+'deg')
 sign.style.setProperty('--ty',-3*(e.clientY/innerHeight-.5)+'deg')
}
$('#stage').onpointerleave=()=>sign.removeAttribute('style')
const index=()=>'<h1 class="sr">Projektindex</h1><nav class="list">'+cases.map(p=>`<a class="row" href="#${p.id}"><img src="${p.photos[0][0]}" alt=""><b>${p.name}</b><small>${p.type}</small></a>`).join('')+'</nav>'
const mail='philipspiekermann@hotmail.com'
const social=`<div class="social"><a href="mailto:${mail}">${mail}</a><a href="https://www.linkedin.com/in/philip-spiekermann-450403205/">LinkedIn</a><a href="https://www.behance.net/philsez">Behance</a></div>`
const info=()=>`<section class="simple"><h1 class="big">Hi, ich bin Philip.</h1><p class="copy">Früher war ich Schlosser auf der Zeche. Heute arbeite ich als Art Director in Recklinghausen. Unter dem Namen Philgood Media gestalte ich Marken, Verpackungen und Kampagnen für Gastronomie, Sport und Unternehmen im Ruhrgebiet.<small>Philip Spiekermann · Art Direction &amp; Brand Design</small></p><a class="cta" href="#kontakt">Projekt anfragen</a><div class="social"><a href="/#leistungen">Leistungen</a><a href="/mediendesign-recklinghausen/">Mediendesign Recklinghausen</a><a href="/vereinssport/">Vereinssport</a></div>${social}</section>`
const contact=()=>`<section class="simple"><h1 class="big">Was hast du vor?</h1><form id="request"><label>Dein Projekt<select name="service"><option>Branding &amp; Logo</option><option>Packaging</option><option>Website</option><option>Print &amp; Plakate</option><option>Social Media</option><option>Sonstiges</option></select></label><label>Kurze Beschreibung<textarea rows="2" name="brief" placeholder="Was brauchst du und bis wann?" required maxlength="900"></textarea></label><label>Rückrufnummer (optional)<input autocomplete="tel" type="tel" name="phone" placeholder="+49" maxlength="40"></label><button class="cta">E-Mail vorbereiten</button><p class="formnote">Deine Angaben bleiben bis zum Versand in deinem E-Mail-Programm. <a href="/datenschutz/">Datenschutz</a></p></form>${social}</section>`
function detail(p){
 const next=cases[(cases.indexOf(p)+1)%cases.length]
 const shot=([file,alt],i)=>`<button class="${i===0&&p.id==='sport'?'wide':''}" aria-label="${alt} vergrößern" data-zoom><img src="${file}" alt="${alt}" ${i>1?'loading="lazy"':''}></button>`
 const cut=p.id==='sport'?1:2
 return `<article><h1 class="badge" style="--size:${[19.5,13.4,33,21.2,21.8,27.1][cases.indexOf(p)]}vw"><img class="ink" src="${p.id}.svg" alt="${p.name}"></h1><section class="spread">${p.photos.slice(0,cut).map(shot).join('')}</section><div class="intro"><h2>${p.title}</h2><p class="copy">${p.desc}<small>${p.type}${p.note?'<br>'+p.note:''}</small></p>${p.id==="sport"?'<a class="cta" href="/vereinssport/">Alle Vereinsdesigns und Pakete</a>':""}</div><section class="spread">${p.photos.slice(cut).map((photo,i)=>shot(photo,i+cut)).join('')}</section><a class="next" href="#${next.id}">Nächstes Projekt<img src="${next.id}.svg" alt="${next.name}"></a></article>`
}
const homeTitle=document.title
function render(){
 const hash=location.hash.slice(1)
 const aliases=new Map([['fruehschicht','frueh'],['glutenfry','gluten'],['arbeiten','index'],['poster','posters']])
 const sportsRequest=/^kontakt-sport(?:-[123])?$/.test(hash)
 let path=sportsRequest?'kontakt':aliases.get(hash)||hash,p=cases.find(e=>e.id===path)
 if(!p&&!['index','info','kontakt'].includes(path))path=''
 const previous=current
 current=path
 if(zoom.open)zoom.close()
 home.hidden=!!path
 page.hidden=!path
 document.title=path?(p?.name||{info:'Info',index:'Index',kontakt:'Kontakt'}[path])+' — Philgood Media':homeTitle
 left.innerHTML=path?'Zurück':indexLabel
 left.href=path?(p&&previous==='index'?'#index':'#'):'#index'
 right.innerHTML=path&&path!=='kontakt'?'Kontakt':infoLabel
 right.href=path&&path!=='kontakt'?'#kontakt':'#info'
 page.innerHTML=p?detail(p):({index,info,kontakt:contact}[path]?.()||'')
 if(sportsRequest){
  const form=$('#request')
  form.elements.service.value='Social Media'
  const pack=['Starter-Kit','Club-Kit Komplett','Laufende Betreuung'][Number(hash.slice(-1))-1]
  if(pack)form.elements.brief.value='Ich interessiere mich für das Vereinspaket „'+pack+'“. '
 }
 if(!initial){
  if(path)page.focus({preventScroll:true})
  else{
   document.querySelectorAll('.tag').forEach(t=>t.style.animation='none')
   const dest=$('#board a[href="#'+previous+'"]')||left
   dest.focus({preventScroll:true})
  }
 }
 initial=false
 if(['leistungen','ueber'].includes(hash)){
  const section=document.getElementById(hash)
  section.tabIndex=-1
  section.focus({preventScroll:true})
  section.scrollIntoView()
 }else scrollTo(0,0)
}
page.onclick=e=>{
 const b=e.target.closest('[data-zoom]')
 if(!b)return
 const img=b.querySelector('img')
 $('#zoom img').src=img.src
 $('#zoom img').alt=img.alt
 zoom.showModal()
}
zoom.onclick=()=>zoom.close()
page.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(e.target)
 const subject='Projektanfrage – '+data.get('service')
 const body='Hallo Philip,\n\n'+data.get('brief')+(data.get('phone')?'\n\nMeine Rückrufnummer: '+data.get('phone'):'')
 location.href='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
}
window.onhashchange=render
window.onkeydown=e=>{if(e.key==='Escape'&&!zoom.open&&current)location.hash=''}
if('scrollRestoration' in history)history.scrollRestoration='manual'
render()

// The hit area stays fixed. Only the artwork and its folded reverse move.
const board=$('#board')
const stickers=new Map([...board.querySelectorAll('.tag')].map(tag=>[tag,{
 tag,face:tag.querySelector('.face'),back:tag.querySelector('.back'),
 angle:parseFloat(tag.style.getPropertyValue('--r'))*Math.PI/180,
 value:0,target:0,frame:0,side:1,tilt:-.26
}]))
function geometry(s){
 const rect=s.tag.getBoundingClientRect()
 s.w=s.tag.offsetWidth
 s.h=s.tag.offsetHeight
 s.cx=rect.left+rect.width/2
 s.cy=rect.top+rect.height/2
}
function drawFold(s){
 const {w,h,side,tilt,value,tag,face,back}=s
 if(!value||!w||!h){
  tag.classList.remove('lifted')
  face.style.clipPath=''
  return
 }
 const angle=tilt*Math.min(1,value*1.35)
 const nx=side*Math.cos(angle),ny=Math.sin(angle)
 // n dot p = k is the crease. Mirror the die-cut mask across it,
 // foreshortening the lifted part as it curves away from the sign.
 const amount=value*Math.min(w*.143,h*.32)
 const k=nx*w/2+ny*h/2+Math.abs(nx)*w/2-amount
 const cut=y=>((k-ny*y)/nx).toFixed(2)+'px '+y+'px'
 const edge=side>0?'100%':'0%',inside=side>0?'0%':'100%'
 const line=cut(-1)+','+cut(h+1)
 const clip=sideX=>'polygon('+sideX+' -1px,'+line+','+sideX+' 101%)'
 const f=1.79
 face.style.clipPath=clip(inside)
 back.style.clipPath=clip(edge)
 back.style.transform='matrix('+[1-f*nx*nx,-f*nx*ny,-f*nx*ny,1-f*ny*ny,f*k*nx,f*k*ny].join(',')+')'
 const a=Math.atan2(nx,-ny)*180/Math.PI
 const start=Math.abs(nx)*w+Math.abs(ny)*h/2-amount
 const stops=[[0,'#a8a49a'],[.11,'#e1ded4'],[.32,'#fffef9'],[.61,'#f9f8ef'],[.92,'#cac9bd'],[1.25,'#edeae0']]
 back.style.backgroundImage='linear-gradient('+a+'deg,'+stops.map(([p,color])=>color+' '+(start+amount*p).toFixed(2)+'px').join(',')+')'
 tag.style.setProperty('--shadow-x',(-nx*amount*.10).toFixed(2)+'px')
 tag.style.setProperty('--soft',Math.min(5,amount*.15).toFixed(2)+'px')
 tag.classList.add('lifted')
}
function animateFold(s,now){
 const dt=Math.max(1,now-s.last)
 s.last=now
 s.value+=(s.target-s.value)*(1-Math.exp(-dt/(s.target>s.value?85:63)))
 if(Math.abs(s.value-s.target)<.005)s.value=s.target
 drawFold(s)
 s.frame=s.value===s.target?0:requestAnimationFrame(t=>animateFold(s,t))
}
function moveFold(s,target){
 if(!s)return
 s.target=target
 if(!s.frame&&target!==s.value){
  s.last=performance.now()
  s.frame=requestAnimationFrame(t=>animateFold(s,t))
 }
}
function lift(s,e,enter=true){
 if(!s||still.matches||home.hidden)return
 if(enter)geometry(s)
 const dx=e?e.clientX-s.cx:s.w*.38,dy=e?e.clientY-s.cy:-s.h*.3
 const x=(dx*Math.cos(s.angle)+dy*Math.sin(s.angle))/s.w
 const y=(-dx*Math.sin(s.angle)+dy*Math.cos(s.angle))/s.h
 if(enter){
  s.side=x<0?-1:1
  s.tilt=(y>0?1:-1)*Math.min(.37,.54*s.w/s.h)*(.63+Math.min(.5,Math.abs(y)))
 }
 moveFold(s,.78+.3*Math.min(1,Math.abs(x)*2))
}
let demo,held
function stopDemo(){
 clearTimeout(demo)
 if(held)moveFold(held,0)
 held=null
}
function resetFolds(){
 stopDemo()
 for(const s of stickers.values()){
  cancelAnimationFrame(s.frame)
  s.target=s.value=s.frame=0
  drawFold(s)
 }
}
for(const [tag,s] of stickers){
 tag.addEventListener('pointerenter',e=>{
  if(e.pointerType==='touch')return
  stopDemo()
  lift(s,e)
 })
 tag.addEventListener('pointermove',e=>{
  if(e.pointerType!=='touch')lift(s,e,!s.target)
 })
 tag.addEventListener('pointerleave',e=>{
  if(e.pointerType!=='touch')moveFold(s,0)
 })
 tag.addEventListener('focus',()=>{if(tag.matches(':focus-visible')){stopDemo();lift(s)}})
 tag.addEventListener('blur',()=>moveFold(s,0))
}
// Follow a finger across adjacent stickers without intercepting a normal tap.
let touched=null,touchStart=null,swiped=false
function followFinger(e){
 const next=stickers.get(document.elementFromPoint(e.clientX,e.clientY)?.closest('.tag'))
 if(touched!==next)moveFold(touched,0)
 lift(next,e,touched!==next)
 touched=next
}
board.addEventListener('pointerdown',e=>{
 stopDemo()
 swiped=false
 if(e.pointerType==="touch"&&e.isPrimary){touchStart=[e.clientX,e.clientY];followFinger(e)}
})
board.addEventListener('pointermove',e=>{
 if(e.pointerType==="touch"&&e.isPrimary&&touchStart){
  if(Math.hypot(e.clientX-touchStart[0],e.clientY-touchStart[1])>12)swiped=true
  followFinger(e)
 }
})
board.addEventListener("click",e=>{if(swiped&&e.detail>0)e.preventDefault();swiped=false})
function release(){moveFold(touched,0);touched=null;touchStart=null}
window.addEventListener('pointerup',release)
window.addEventListener('pointercancel',release)
window.addEventListener('blur',resetFolds)
window.addEventListener('resize',resetFolds)
still.addEventListener('change',resetFolds)
window.addEventListener('hashchange',resetFolds)
if(!location.hash&&!still.matches&&matchMedia('(hover: none), (pointer: coarse), (max-width: 700px)').matches){
 const hint=stickers.get(board.querySelector('[href="#bean"]'))
 demo=setTimeout(()=>{
  if(home.hidden||document.hidden||still.matches)return
  held=hint
  geometry(hint)
  hint.side=1
  hint.tilt=-.28
  moveFold(hint,1.08)
  demo=setTimeout(stopDemo,680)
 },2100)
}
