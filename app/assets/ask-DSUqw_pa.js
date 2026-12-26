import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$r as t,Ao as n,Bn as r,Co as i,Gs as a,Ho as o,Io as s,Ks as c,Oi as l,So as u,Ws as d,Yr as f,d as p,di as m,f as h,ho as g,ii as _,mi as v,mo as ee,ni as y,oc as te,oi as b,os as x,ri as S,ui as C,wo as w,yi as T,yo as E,zn as D}from"./index-CC_urqoz.js";import{t as O}from"./chevron-down-DSzGRAc_.js";import{t as k}from"./copy-DQWcW036.js";import{a as A,i as j,n as M,o as N,s as P,t as F}from"./told-Ca_o2VV8.js";import{n as ne,t as I}from"./walls-CfjfgUkC.js";var L={name:`clipboard-paste`,size:24,node:[[`path`,{d:`M12 14h8`,key:`wtagox`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v2.37`,key:`d3x6ps`}],[`path`,{d:`m17 17 3-3-3-3`,key:`ehe49m`}],[`path`,{d:`M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37`,key:`50dpwd`}],[`rect`,{x:`8`,y:`2`,width:`8`,height:`4`,rx:`1`,key:`ublpy`}]]};L.node;var R=_(L),z=e(te(),1),B=`Lies den Grundriss auf dem Bild aus und gib ihn als JSON zurück. Eine App baut daraus die Wohnung in 3D.

Koordinaten
- Alles in Metern, auf Zentimeter genau. x läuft nach rechts, y nach unten.
- Der Nullpunkt ist die linke obere Ecke der Außenwand.

So gehst du vor
1. Lies alle Maßketten, auch die Wanddicken. Maße mit Punkt oder Komma sind Meter (3.01), kleine Zahlen ohne Meterangabe sind Zentimeter (36.5 oder 24).
2. Addiere jede Kette vom Nullpunkt aus. So bekommst du die Lage der Wände. Links und rechts, oben und unten müssen zusammenpassen.
3. Was kein Maß hat, schätzt du aus dem Verhältnis zu den Strecken, die eines haben. Stehen nur Flächen im Plan, bestimme zuerst die Lage aller Wände in Bildpunkten. Rechne dann aus allen Flächen zusammen einen einzigen Maßstab aus, er gilt für das ganze Bild.
4. Trage jeden Raum mit seinen Innenkanten ein, also ohne Wände. Ein Raum besteht aus einem oder mehreren Rechtecken, die lückenlos aneinanderstoßen. Ein L-förmiger Flur sind zum Beispiel zwei.
5. Zwischen zwei Räumen bleibt genau die Wanddicke frei. Aus diesen Lücken macht die App die Wände. Räume dürfen sich nicht überlappen.
6. Rechne für jeden Raum die Fläche nach und vergleiche sie mit der Zahl im Bild. Weicht sie mehr als 5 % ab, prüfe die Kanten noch einmal.

Räume
- Küche, Essen und Wohnen ohne Wand dazwischen sind ein Raum mit dem Typ "living".
- Typen: living, kitchen, bedroom, bath, hall, storage. Eine Küche mit eigenen Wänden ist kitchen. Kinder-, Gäste- und Arbeitszimmer sind bedroom.
- Heißen die Zimmer nur "Zimmer 1" und "Zimmer 2" und gibt es kein Wohnzimmer, ist das größte "living".
- Schräge und runde Wände werden zu Stufen von mindestens 0.5 m, beim Raum und bei "outline" an denselben Stellen.
- Schächte und Vorwände sind keine Räume, sie bleiben Lücke.
- Terrasse, Balkon und Loggia stehen in "outdoor", nicht in "rooms".

Öffnungen
- Jede Tür, jedes Fenster und jeder Durchgang kommt einmal vor. Hat ein Raum keine Tür und keinen Durchgang, hast du etwas übersehen.
- "room" ist einer der beiden Räume, "side" die Seite dieses Raums, in der die Öffnung liegt: top, right, bottom oder left.
- "to" ist der Raum dahinter oder "outside".
- "from" und "until" sind Anfang und Ende der Öffnung: bei top und bottom als x, bei left und right als y.
- Typen: door, entrance (Wohnungstür), window, glassdoor (Terrassen- oder Balkontür), passage (Durchgang ohne Türblatt, auch wenn zwischen zwei Räumen die ganze Wand fehlt).
- Bei Türen: "opensInto" ist der Raum, in dem der Türbogen gezeichnet ist. "hinge" ist "from" oder "until", je nachdem, an welchem Ende das Türblatt befestigt ist.

"name" ist eine kurze Bezeichnung ohne Adresse und ohne Namen von Personen. "outline" ist die Außenkante des Gebäudes samt Außenwänden, als ein oder mehrere Rechtecke [x links, y oben, x rechts, y unten], ohne Terrasse.

Schreib unter "unsure", was du schätzen musstest. Antworte am Ende nur mit einem JSON-Block in genau dieser Form (das Beispiel zeigt eine andere Wohnung):

{
  "name": "Kleine Wohnung",
  "outline": [[0, 0, 6.6, 5.0]],
  "rooms": [
    { "id": "wohnen", "name": "Wohnen", "type": "living", "area": 17.2, "rects": [[0.3, 0.3, 4.3, 4.7]] },
    { "id": "bad", "name": "Bad", "type": "bath", "area": 4.4, "rects": [[4.4, 0.3, 6.3, 2.6]] },
    { "id": "flur", "name": "Flur", "type": "hall", "area": 3.8, "rects": [[4.4, 2.7, 6.3, 4.7]] }
  ],
  "openings": [
    { "kind": "window", "room": "wohnen", "side": "top", "to": "outside", "from": 1.2, "until": 2.8 },
    { "kind": "door", "room": "wohnen", "side": "right", "to": "flur", "from": 3.4, "until": 4.2, "opensInto": "wohnen", "hinge": "until" },
    { "kind": "door", "room": "bad", "side": "bottom", "to": "flur", "from": 5.2, "until": 6.0, "opensInto": "bad", "hinge": "from" },
    { "kind": "entrance", "room": "flur", "side": "right", "to": "outside", "from": 3.2, "until": 4.1, "opensInto": "flur", "hinge": "until" }
  ],
  "outdoor": [{ "name": "Balkon", "rect": [0, 5.0, 3.0, 6.4] }],
  "unsure": ["Fensterbreite im Bad geschätzt"]
}`,V=`Darin steckt kein Grundriss. Kopiere die ganze Antwort deiner KI, mit allem zwischen der ersten und der letzten geschweiften Klammer.`,re=`Die Antwort hört mittendrin auf. Bitte deine KI, den JSON-Block noch einmal vollständig zu schreiben.`,ie=`Das ist das Beispiel aus der Anweisung. Kopiere die Antwort, die deine KI zu deinem Bild geschrieben hat.`,H=`In der Antwort steht kein einziger Raum mit Maßen. Schick deiner KI das Bild noch einmal, zusammen mit der Anweisung.`,ae=`Die Maße in der Antwort können nicht stimmen, so groß ist keine Wohnung. Bitte deine KI, alles in Metern anzugeben.`,[oe,se,ce,le]=[4e5,40,12,120],ue=.03,de=.05,[et,tt]=[.15,.08],U=60,W=e=>!!e&&typeof e==`object`&&!Array.isArray(e),G=e=>Array.isArray(e)?e:[],K=e=>typeof e==`string`?e.trim().slice(0,200):``,q=e=>typeof e==`number`?e:typeof e==`string`&&e.trim()?Number(e.replace(`,`,`.`).replace(/\s*m²?$/,``)):NaN,J=(e,t=2)=>e.toFixed(t).replace(`.`,`,`);function nt(e){let t=[],n=!1;for(let r=e.indexOf(`{`);r>=0;r=e.indexOf(`{`,r+1)){let[i,a,o]=[0,!1,-1];for(let t=r;t<e.length&&o<0;t++){let n=e[t];a?n===`\\`?t++:n===`"`&&(a=!1):n===`"`?a=!0:n===`{`?i++:n===`}`&&!--i&&(o=t)}if(o<0){n||=/"rooms"\s*:/.test(e.slice(r));break}try{let n=JSON.parse(e.slice(r,o+1).replace(/,(\s*[}\]])/g,`$1`));W(n)&&(t.push(n),r=o)}catch{}}return{found:t,cut:n}}var rt={living:`living`,kitchen:`kitchen`,bedroom:`bedroom`,bath:`bath`,hall:`hall`,storage:`storage`},it=e=>/(^|[^a-zäöüß])(zimmer|zi|raum)(?![a-zäöüß])/i.test(e)&&!/wohn|essen|koch|küche|schlaf|eltern|kind|gast|gäst|arbeit|büro|ankleide/i.test(e),at=new Map([[`door`,{kind:`door`}],[`entrance`,{kind:`door`,entry:!0}],[`passage`,{kind:`door`,open:!0}],[`window`,{kind:`window`}],[`glassdoor`,{kind:`glassdoor`}]]),ot=e=>{let t=G(e).slice(0,4).map(q);return t.length<4||!t.every(Number.isFinite)?null:[Math.min(t[0],t[2]),Math.min(t[1],t[3]),Math.max(t[0],t[2]),Math.max(t[1],t[3])]},st=e=>G(e).slice(0,ce).map(ot).filter(e=>e!==null);function ct(e){let t=[];for(let n of[...e].sort((e,t)=>e-t)){let e=t.at(-1);e&&n-e[0]<=ue?e.push(n):t.push([n])}let n=new Map(t.flatMap(e=>e.map(t=>[t,d(e.reduce((e,t)=>e+t,0)/e.length)])));return e=>n.get(e)??e}var Y=(e,[t,n])=>e.some(e=>t>e[0]&&t<e[2]&&n>e[1]&&n<e[3]),lt=(e,t,n)=>e===`x`?[t,n]:[n,t],X=e=>e.rects.reduce((e,t)=>e+c(t),0),ut=e=>{let t=e.reduce((e,t)=>c(t)>c(e)?t:e);return[(t[0]+t[2])/2,(t[1]+t[3])/2]};function dt(e,t,n){let[r,i]=[0,1].map(t=>[...new Set(e.rects.flatMap(e=>[e[t],e[t+2]]))].sort((e,t)=>e-t));return I(r,i,(t,n)=>Y(e.rects,[(r[t]+r[t+1])/2,(i[n]+i[n+1])/2])).flatMap(r=>r.map((i,a)=>{let[o,s]=[r[(a+r.length-1)%r.length].p,r[(a+1)%r.length].p].sort((e,t)=>e-t),c=[.25,.5,.75].map(e=>{let r=o+(s-o)*e;for(let e=.01;e<=x.thickMax;e+=.01){let a=lt(i.axis,r,i.p+i.out*e);if(t.some(e=>Y(e.rects,a)))return 0;if(!Y(n,a))return e-.01}return 0}),l=Math.round(Math.max(...c)*100)/100;return{room:e.id,axis:i.axis,out:i.out,a:o,b:s,c:i.p,thick:l>=x.wallMin?l:E.outer}}))}var en={top:{axis:`x`,out:-1,k:1},bottom:{axis:`x`,out:1,k:3},left:{axis:`z`,out:-1,k:0},right:{axis:`z`,out:1,k:2}};function tn(e,t,n,r){let[i,a]=t.axis===`x`?[0,2]:[1,3],o=e.rects.map(e=>({c:e[t.k],lap:Math.min(r,e[a])-Math.max(n,e[i])})).filter(e=>e.lap>.05);return o.length?o.reduce((e,n)=>(n.c-e.c)*t.out>.001&&n.lap>=.5*e.lap?n:e).c:null}function nn(e,t){let n=(e,n)=>t.some(t=>t.kind!==`window`&&(t.room===e.id&&t.to===n.id||t.room===n.id&&t.to===e.id));return e.flatMap((t,r)=>e.slice(r+1).filter(e=>!n(t,e)).flatMap(e=>t.rects.flatMap(n=>e.rects.flatMap(e=>Object.values(en).flatMap(({axis:r,k:i})=>{let[a,o]=r===`x`?[0,2]:[1,3],[s,c]=[Math.max(n[a],e[a]),Math.min(n[o],e[o])];return Math.abs(n[i]-e[(i+2)%4])<.02&&c-s>x.doorMin?[{room:t.id,kind:`door`,axis:r,c:n[i],a:s,b:c,sill:0,head:2.1,open:!0}]:[]})))))}function rn(e){let t=e=>({ok:!1,reason:e});if(e.length>oe)return t(V);let{found:n,cut:r}=nt(e),l=n.findLast(e=>Array.isArray(e.rooms));if(!l)return t(r?re:V);if(JSON.stringify(l)===JSON.stringify(nt(`Lies den Grundriss auf dem Bild aus und gib ihn als JSON zurück. Eine App baut daraus die Wohnung in 3D.

Koordinaten
- Alles in Metern, auf Zentimeter genau. x läuft nach rechts, y nach unten.
- Der Nullpunkt ist die linke obere Ecke der Außenwand.

So gehst du vor
1. Lies alle Maßketten, auch die Wanddicken. Maße mit Punkt oder Komma sind Meter (3.01), kleine Zahlen ohne Meterangabe sind Zentimeter (36.5 oder 24).
2. Addiere jede Kette vom Nullpunkt aus. So bekommst du die Lage der Wände. Links und rechts, oben und unten müssen zusammenpassen.
3. Was kein Maß hat, schätzt du aus dem Verhältnis zu den Strecken, die eines haben. Stehen nur Flächen im Plan, bestimme zuerst die Lage aller Wände in Bildpunkten. Rechne dann aus allen Flächen zusammen einen einzigen Maßstab aus, er gilt für das ganze Bild.
4. Trage jeden Raum mit seinen Innenkanten ein, also ohne Wände. Ein Raum besteht aus einem oder mehreren Rechtecken, die lückenlos aneinanderstoßen. Ein L-förmiger Flur sind zum Beispiel zwei.
5. Zwischen zwei Räumen bleibt genau die Wanddicke frei. Aus diesen Lücken macht die App die Wände. Räume dürfen sich nicht überlappen.
6. Rechne für jeden Raum die Fläche nach und vergleiche sie mit der Zahl im Bild. Weicht sie mehr als 5 % ab, prüfe die Kanten noch einmal.

Räume
- Küche, Essen und Wohnen ohne Wand dazwischen sind ein Raum mit dem Typ "living".
- Typen: living, kitchen, bedroom, bath, hall, storage. Eine Küche mit eigenen Wänden ist kitchen. Kinder-, Gäste- und Arbeitszimmer sind bedroom.
- Heißen die Zimmer nur "Zimmer 1" und "Zimmer 2" und gibt es kein Wohnzimmer, ist das größte "living".
- Schräge und runde Wände werden zu Stufen von mindestens 0.5 m, beim Raum und bei "outline" an denselben Stellen.
- Schächte und Vorwände sind keine Räume, sie bleiben Lücke.
- Terrasse, Balkon und Loggia stehen in "outdoor", nicht in "rooms".

Öffnungen
- Jede Tür, jedes Fenster und jeder Durchgang kommt einmal vor. Hat ein Raum keine Tür und keinen Durchgang, hast du etwas übersehen.
- "room" ist einer der beiden Räume, "side" die Seite dieses Raums, in der die Öffnung liegt: top, right, bottom oder left.
- "to" ist der Raum dahinter oder "outside".
- "from" und "until" sind Anfang und Ende der Öffnung: bei top und bottom als x, bei left und right als y.
- Typen: door, entrance (Wohnungstür), window, glassdoor (Terrassen- oder Balkontür), passage (Durchgang ohne Türblatt, auch wenn zwischen zwei Räumen die ganze Wand fehlt).
- Bei Türen: "opensInto" ist der Raum, in dem der Türbogen gezeichnet ist. "hinge" ist "from" oder "until", je nachdem, an welchem Ende das Türblatt befestigt ist.

"name" ist eine kurze Bezeichnung ohne Adresse und ohne Namen von Personen. "outline" ist die Außenkante des Gebäudes samt Außenwänden, als ein oder mehrere Rechtecke [x links, y oben, x rechts, y unten], ohne Terrasse.

Schreib unter "unsure", was du schätzen musstest. Antworte am Ende nur mit einem JSON-Block in genau dieser Form (das Beispiel zeigt eine andere Wohnung):

{
  "name": "Kleine Wohnung",
  "outline": [[0, 0, 6.6, 5.0]],
  "rooms": [
    { "id": "wohnen", "name": "Wohnen", "type": "living", "area": 17.2, "rects": [[0.3, 0.3, 4.3, 4.7]] },
    { "id": "bad", "name": "Bad", "type": "bath", "area": 4.4, "rects": [[4.4, 0.3, 6.3, 2.6]] },
    { "id": "flur", "name": "Flur", "type": "hall", "area": 3.8, "rects": [[4.4, 2.7, 6.3, 4.7]] }
  ],
  "openings": [
    { "kind": "window", "room": "wohnen", "side": "top", "to": "outside", "from": 1.2, "until": 2.8 },
    { "kind": "door", "room": "wohnen", "side": "right", "to": "flur", "from": 3.4, "until": 4.2, "opensInto": "wohnen", "hinge": "until" },
    { "kind": "door", "room": "bad", "side": "bottom", "to": "flur", "from": 5.2, "until": 6.0, "opensInto": "bad", "hinge": "from" },
    { "kind": "entrance", "room": "flur", "side": "right", "to": "outside", "from": 3.2, "until": 4.1, "opensInto": "flur", "hinge": "until" }
  ],
  "outdoor": [{ "name": "Balkon", "rect": [0, 5.0, 3.0, 6.4] }],
  "unsure": ["Fensterbreite im Bad geschätzt"]
}`).found.at(-1)))return t(r?re:ie);let f=[],p=G(l.rooms).filter(W).slice(0,se).map((e,t)=>({src:e,id:K(e.id)||`raum${t+1}`,rects:st(e.rects)})),m=p.flatMap(e=>e.rects);if(!m.length)return t(H);let h=Math.max(...m.flatMap(e=>[e[2],e[3]]))-Math.min(...m.flatMap(e=>[e[0],e[1]])),_=h<=U?1:h<=6e3?.01:.001;if(h*_>U)return t(ae);_<1&&f.push(`Die Maße kamen in ${_===.01?`Zentimetern`:`Millimetern`} und sind umgerechnet.`);let[v,y]=[0,1].map(e=>ct(m.flatMap(t=>[t[e]*_,t[e+2]*_]))),te=e=>[v(e[0]*_),y(e[1]*_),v(e[2]*_),y(e[3]*_)],b=new Set,S=p.flatMap(({src:e,id:t,rects:n})=>{let r=n.map(te).filter(e=>e[2]-e[0]>.05&&e[3]-e[1]>.05),i=K(e.name)||ee[rt[K(e.type)]??`storage`].name;return!r.length||b.has(t)?(f.push(`„${i}“ fehlt, die Antwort nennt dafür keine brauchbaren Maße.`),[]):(b.add(t),[{id:t,name:i.slice(0,40),type:rt[K(e.type)]??`bedroom`,area:q(e.area),rects:r}])});if(!S.length)return t(H);let C=S.filter(e=>it(e.name)&&(e.type===`bedroom`||e.type===`living`)).sort((e,t)=>X(t)-X(e));C.length&&!S.some(e=>e.type===`living`||e.type===`kitchen`&&X(e)>X(C[0]))&&(C[0].type=`living`);let w=S.filter(e=>e.type===`kitchen`),T=S.filter(e=>e.type===`living`);T.length&&T.every(e=>C.includes(e))&&f.push(`Im Plan steht kein Wohnzimmer. „${T[0].name}“ wird als Wohnzimmer eingerichtet. Am Zeichentisch kannst du das ändern.`),w.length&&T.length?T.forEach(e=>e.type=`lounge`):w.length===1&&(w[0].type=`living`),S.forEach((e,t)=>S.slice(t+1).forEach(t=>{let n=e.rects.reduce((e,n)=>e+t.rects.reduce((e,t)=>e+a(n,t),0),0);n>.05&&f.push(`„${e.name}“ und „${t.name}“ überdecken sich um ${J(n,1)} m². Prüfe die Wand dazwischen.`)}));let E=st(l.outline).map(e=>e.map(e=>d(e*_))),D=0,O=G(l.openings).filter(W).slice(0,le).flatMap(e=>{let[t,n]=[at.get(K(e.kind)),en[K(e.side)]],r=S.find(t=>t.id===K(e.room)),[i,a]=[q(e.from)*_,q(e.until)*_].sort((e,t)=>e-t),o=r&&n&&Number.isFinite(i+a)&&a>i?tn(r,n,i,a):null;if(!r||o===null||!t)return D++,[];let s=t.kind===`window`?r.type===`bath`?1.2:.9:0;return[{...t,room:r.id,axis:n.axis,c:o,a:i,b:a,sill:s,head:2.1,to:K(e.to),out:n.out,into:K(e.opensInto),hinge:K(e.hinge)}]});D&&f.push(`${D>1?`${D} Türen oder Fenster gehören`:`Eine Tür oder ein Fenster gehört`} in der Antwort zu keiner Wand und ${D>1?`fehlen`:`fehlt`}.`);let k=ne({height:g.height,faces:S.flatMap(e=>dt(e,S.filter(t=>t!==e),E)),holes:[...O,...nn(S,O)],rooms:S.map(e=>({id:e.id,type:e.type,name:e.name,seed:ut(e.rects)})),exact:!0,passage:x.doorMin},K(l.name)),A=k.trace;if(!u(A).areas.length)return t(`Aus der Antwort ergibt sich kein geschlossener Raum. Schick deiner KI das Bild noch einmal, am besten mit einem größeren Modell.`);f.push(...k.notes);let j=new Map(S.map(e=>[e.id,i(A,ut(e.rects))])),M=e=>S.find(t=>t.id===e)?.name,N=new Set;A={...A,openings:A.openings.map(e=>{let t=A.walls.find(t=>t.id===e.wall),n=n=>Math.abs((n.a+n.b)/2-e.at)+Math.abs(n.c-t.c),r=O.filter(r=>r.axis===t.axis&&r.kind===e.kind&&n(r)<.7).sort((e,t)=>n(e)-n(t))[0];if(!r)return e;let a=i(A,s({axis:t.axis,c:t.c+r.out*(t.t/2+.03)},e.at)),o=r.to===`outside`?null:j.get(r.to);if(o!==void 0&&a!==o&&!N.has(r.room+r.to)){N.add(r.room+r.to);let[t,n]=[e.kind===`window`?`Ein Fenster`:`Eine Tür`,`in „${M(r.room)}“`];f.push(`${t} ${n} soll ${o?`nach „${M(r.to)}“`:`nach draußen`} führen. In der Zeichnung liegt dahinter ${a?.room?`„${a.room.name}“`:a?`eine Fläche ohne Namen`:`nichts mehr`}.`)}if(e.kind===`window`)return e;let c=r.hinge===`until`?`to`:r.hinge===`from`?`from`:e.hinge,l=r.into&&r.into===r.room?-r.out:r.into&&(r.into===r.to||r.into===`outside`)?r.out:0;return{...e,hinge:c,...l?{swing:l,turned:!0}:{}}})};let P=(e,t,n)=>({name:e,area:t,plan:n,gap:Math.abs(t-n),rate:Math.abs(t/n-1)}),F=S.flatMap(e=>{let t=j.get(e.id)?.area;return t&&e.area>0?[P(`„${e.name}“ hat`,t,e.area)]:[]}),I=P(`Zusammen sind es`,F.reduce((e,t)=>e+t.area,0),F.reduce((e,t)=>e+t.plan,0)),L=F.filter(e=>e.rate>de&&e.gap>.3),R=L.some(e=>e.rate>et&&e.gap>=1)||L.length>0&&F.length>1&&I.rate>tt,z=[...L,...R&&F.length>1&&F.length===S.length?[I]:[]].map(e=>`${e.name} ${J(e.area,1)} statt ${J(e.plan,1)} m²`);z.length&&!R&&f.push(`Die Fläche weicht vom Plan ab: ${z.join(`, `)}.`);let B=G(l.outdoor).filter(W).flatMap(e=>{let t=ot(e.rect);return t?[{name:K(e.name)||`Terrasse`,r:t.map(e=>e*_)}]:[]}).sort((e,t)=>c(t.r)-c(e.r));if(B.length){let[e,...t]=B,n=o(A,[e.r[0],e.r[1]],[e.r[2],e.r[3]]);n.ok&&(A=n.trace);let r=n.ok?t:B;r.length&&f.push(`${r.map(e=>`„${e.name}“`).join(`, `)} fehlt. Die App zeichnet nur eine Terrasse, und sie muss am Haus liegen.`)}return{ok:!0,trace:A,notes:f,wrong:R?z:[],unsure:G(l.unsure).map(K).filter(Boolean).slice(0,12)}}var Z=C(),an=[[`Claude`,`https://claude.ai/new`],[`ChatGPT`,`https://chatgpt.com/`]];function Q({n:e,title:t,children:n}){return Z.jsxs(`section`,{"aria-labelledby":`ki-${e}`,className:F,children:[Z.jsxs(`h2`,{id:`ki-${e}`,className:`flex items-center gap-3 text-[20px] leading-tight font-semibold tracking-tight`,children:[Z.jsx(`span`,{"aria-hidden":!0,className:`grid size-7 shrink-0 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-foreground tabular-nums`,children:e}),t]}),n]})}function on(){let[e,t]=z.useState(null),n=z.useRef(null);return Z.jsxs(Q,{n:1,title:`Anweisung und Bild an deine KI`,children:[Z.jsx(`p`,{className:`text-sm leading-relaxed text-pretty text-muted-foreground`,children:`Kopiere die Anweisung und füge sie bei Claude oder ChatGPT ein, zusammen mit dem Bild oder PDF deines Grundrisses. Am besten klappt es, wenn Maße im Plan stehen. Schräge Wände werden zu Stufen.`}),Z.jsxs(D,{className:m(M,`w-full`),onClick:()=>(navigator.clipboard?.writeText(`Lies den Grundriss auf dem Bild aus und gib ihn als JSON zurück. Eine App baut daraus die Wohnung in 3D.

Koordinaten
- Alles in Metern, auf Zentimeter genau. x läuft nach rechts, y nach unten.
- Der Nullpunkt ist die linke obere Ecke der Außenwand.

So gehst du vor
1. Lies alle Maßketten, auch die Wanddicken. Maße mit Punkt oder Komma sind Meter (3.01), kleine Zahlen ohne Meterangabe sind Zentimeter (36.5 oder 24).
2. Addiere jede Kette vom Nullpunkt aus. So bekommst du die Lage der Wände. Links und rechts, oben und unten müssen zusammenpassen.
3. Was kein Maß hat, schätzt du aus dem Verhältnis zu den Strecken, die eines haben. Stehen nur Flächen im Plan, bestimme zuerst die Lage aller Wände in Bildpunkten. Rechne dann aus allen Flächen zusammen einen einzigen Maßstab aus, er gilt für das ganze Bild.
4. Trage jeden Raum mit seinen Innenkanten ein, also ohne Wände. Ein Raum besteht aus einem oder mehreren Rechtecken, die lückenlos aneinanderstoßen. Ein L-förmiger Flur sind zum Beispiel zwei.
5. Zwischen zwei Räumen bleibt genau die Wanddicke frei. Aus diesen Lücken macht die App die Wände. Räume dürfen sich nicht überlappen.
6. Rechne für jeden Raum die Fläche nach und vergleiche sie mit der Zahl im Bild. Weicht sie mehr als 5 % ab, prüfe die Kanten noch einmal.

Räume
- Küche, Essen und Wohnen ohne Wand dazwischen sind ein Raum mit dem Typ "living".
- Typen: living, kitchen, bedroom, bath, hall, storage. Eine Küche mit eigenen Wänden ist kitchen. Kinder-, Gäste- und Arbeitszimmer sind bedroom.
- Heißen die Zimmer nur "Zimmer 1" und "Zimmer 2" und gibt es kein Wohnzimmer, ist das größte "living".
- Schräge und runde Wände werden zu Stufen von mindestens 0.5 m, beim Raum und bei "outline" an denselben Stellen.
- Schächte und Vorwände sind keine Räume, sie bleiben Lücke.
- Terrasse, Balkon und Loggia stehen in "outdoor", nicht in "rooms".

Öffnungen
- Jede Tür, jedes Fenster und jeder Durchgang kommt einmal vor. Hat ein Raum keine Tür und keinen Durchgang, hast du etwas übersehen.
- "room" ist einer der beiden Räume, "side" die Seite dieses Raums, in der die Öffnung liegt: top, right, bottom oder left.
- "to" ist der Raum dahinter oder "outside".
- "from" und "until" sind Anfang und Ende der Öffnung: bei top und bottom als x, bei left und right als y.
- Typen: door, entrance (Wohnungstür), window, glassdoor (Terrassen- oder Balkontür), passage (Durchgang ohne Türblatt, auch wenn zwischen zwei Räumen die ganze Wand fehlt).
- Bei Türen: "opensInto" ist der Raum, in dem der Türbogen gezeichnet ist. "hinge" ist "from" oder "until", je nachdem, an welchem Ende das Türblatt befestigt ist.

"name" ist eine kurze Bezeichnung ohne Adresse und ohne Namen von Personen. "outline" ist die Außenkante des Gebäudes samt Außenwänden, als ein oder mehrere Rechtecke [x links, y oben, x rechts, y unten], ohne Terrasse.

Schreib unter "unsure", was du schätzen musstest. Antworte am Ende nur mit einem JSON-Block in genau dieser Form (das Beispiel zeigt eine andere Wohnung):

{
  "name": "Kleine Wohnung",
  "outline": [[0, 0, 6.6, 5.0]],
  "rooms": [
    { "id": "wohnen", "name": "Wohnen", "type": "living", "area": 17.2, "rects": [[0.3, 0.3, 4.3, 4.7]] },
    { "id": "bad", "name": "Bad", "type": "bath", "area": 4.4, "rects": [[4.4, 0.3, 6.3, 2.6]] },
    { "id": "flur", "name": "Flur", "type": "hall", "area": 3.8, "rects": [[4.4, 2.7, 6.3, 4.7]] }
  ],
  "openings": [
    { "kind": "window", "room": "wohnen", "side": "top", "to": "outside", "from": 1.2, "until": 2.8 },
    { "kind": "door", "room": "wohnen", "side": "right", "to": "flur", "from": 3.4, "until": 4.2, "opensInto": "wohnen", "hinge": "until" },
    { "kind": "door", "room": "bad", "side": "bottom", "to": "flur", "from": 5.2, "until": 6.0, "opensInto": "bad", "hinge": "from" },
    { "kind": "entrance", "room": "flur", "side": "right", "to": "outside", "from": 3.2, "until": 4.1, "opensInto": "flur", "hinge": "until" }
  ],
  "outdoor": [{ "name": "Balkon", "rect": [0, 5.0, 3.0, 6.4] }],
  "unsure": ["Fensterbreite im Bad geschätzt"]
}`)??Promise.reject(Error())).then(()=>t(!0),()=>{t(!1),n.current&&(n.current.open=!0)}),children:[e?Z.jsx(y,{}):Z.jsx(k,{}),` `,Z.jsx(`span`,{"aria-live":`polite`,children:e?`Anweisung kopiert`:`Anweisung kopieren`})]}),e===!1&&Z.jsx(`p`,{role:`alert`,className:`text-[13px] leading-snug text-destructive`,children:`Kopieren ging nicht. Markiere den Text unten und kopiere ihn von Hand.`}),Z.jsx(`div`,{className:`grid grid-cols-2 gap-2.5`,children:an.map(([e,t])=>Z.jsxs(`a`,{href:t,target:`_blank`,rel:`noreferrer`,className:m(r({variant:`outline`}),`h-11 rounded-xl px-3`),children:[Z.jsx(P,{}),` `,e,` öffnen`]},e))}),Z.jsx(`p`,{className:`text-[13px] leading-relaxed text-pretty text-muted-foreground`,children:`Nimm das größte Modell, das du hast. Kleine Modelle übersehen Türen. Das Bild geht an den Anbieter deiner KI, nicht an uns. Name und Adresse schneidest du am besten vorher ab.`}),Z.jsxs(`details`,{ref:n,className:`group/text border-t pt-1`,children:[Z.jsxs(`summary`,{className:`flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-md text-sm font-medium outline-none hover:text-primary focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11 [&::-webkit-details-marker]:hidden`,children:[Z.jsx(`span`,{className:`flex-1`,children:`Anweisung ansehen`}),Z.jsx(O,{"aria-hidden":!0,className:`size-4 text-muted-foreground transition-transform duration-200 group-open/text:rotate-180 motion-reduce:transition-none`})]}),Z.jsx(`pre`,{tabIndex:0,className:`max-h-56 overflow-auto rounded-xl bg-muted p-3 text-xs leading-relaxed whitespace-pre-wrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50`,children:B})]})]})}function sn({text:e,setText:t,error:n,read:r}){let i=z.useRef(null);return Z.jsxs(Q,{n:2,title:`Antwort hier einfügen`,children:[Z.jsx(`label`,{htmlFor:`ki-antwort`,className:`text-sm leading-relaxed text-pretty text-muted-foreground`,children:`Kopiere die ganze Antwort deiner KI und füge sie hier ein. Text davor oder danach stört nicht.`}),Z.jsx(`textarea`,{id:`ki-antwort`,ref:i,value:e,spellCheck:!1,autoComplete:`off`,placeholder:`{ "name": …, "rooms": [ … ] }`,"aria-invalid":!!n,"aria-describedby":n?`ki-fehler`:void 0,onChange:e=>t(e.target.value),className:`min-h-40 w-full flex-1 resize-none rounded-xl border border-input bg-transparent p-3 font-mono text-base leading-relaxed outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive sm:text-xs`}),n&&Z.jsx(`p`,{id:`ki-fehler`,role:`alert`,className:`text-[13px] leading-snug text-pretty text-destructive`,children:n}),e.trim()?Z.jsxs(D,{className:m(M,`w-full`),onClick:()=>r(e),children:[`Grundriss ansehen `,Z.jsx(S,{})]}):Z.jsxs(D,{variant:`outline`,className:m(M,`w-full`),onClick:()=>(navigator.clipboard?.readText?.()??Promise.reject(Error())).then(e=>{t(e),r(e)},()=>i.current?.focus()),children:[Z.jsx(R,{}),` Antwort einfügen`]})]})}function $({title:e,items:t,alarm:n,foot:r}){return t.length?Z.jsxs(`div`,{className:`flex flex-col gap-2 text-[13px] leading-snug`,children:[Z.jsxs(`h2`,{className:m(`flex items-center gap-1.5 font-semibold`,n&&`text-destructive`),children:[n&&Z.jsx(f,{"aria-hidden":!0,className:`size-4`}),` `,e]}),Z.jsx(`ul`,{className:m(`flex list-disc flex-col gap-1.5 pl-4 text-pretty marker:text-foreground/30`,!n&&`text-muted-foreground`),children:t.map((e,t)=>Z.jsx(`li`,{children:h(e)},t))}),r&&Z.jsx(`p`,{className:`text-pretty text-muted-foreground`,children:r})]}):null}function cn({got:e,again:r,furnish:i,draw:a}){let{trace:o,notes:s,unsure:c,wrong:u}=e,d=z.useMemo(()=>w(o),[o]),f=d.filter(e=>e.level===`error`).map(e=>e.text),h=l(e=>e.trace.walls.length?e.trace.name:null),g=!!f.length||!!u.length,_=Z.jsxs(D,{variant:g?`default`:`outline`,className:m(M,`w-full`),onClick:a,children:[Z.jsx(t,{}),` `,f.length?`Am Zeichentisch ergänzen`:u.length?`Am Zeichentisch prüfen`:`Am Zeichentisch ändern`]});return Z.jsxs(`div`,{className:`grid flex-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8`,children:[Z.jsx(`figure`,{className:`relative h-[clamp(240px,50dvh-60px,400px)] overflow-hidden rounded-[18px] border bg-card lg:h-[min(62dvh,560px)]`,"aria-label":`Zeichnung aus der Antwort deiner KI`,children:Z.jsx(A,{trace:o})}),Z.jsxs(`div`,{className:`flex flex-col gap-4`,children:[Z.jsxs(`div`,{role:`status`,className:`flex flex-col gap-1 border-b pb-4`,children:[Z.jsx(`p`,{className:`text-[15px] font-semibold tabular-nums`,children:j(o)}),Z.jsxs(`p`,{className:`text-sm text-muted-foreground tabular-nums`,children:[`Zusammen `,p({rough:!0}).sqm(n(o)),`. Steht in deinem Plan etwas anderes, stimmt ein Maß nicht.`]})]}),Z.jsxs(`div`,{className:`flex flex-col gap-4 lg:max-h-72 lg:overflow-y-auto lg:overscroll-contain`,children:[Z.jsx($,{title:`Das fehlt noch`,items:f,alarm:!0}),Z.jsx($,{title:`Das passt nicht zu deinem Plan`,items:u,alarm:!0,foot:`Prüfe am Zeichentisch ein Maß. Oder nenne deiner KI diese Zahlen und lass sie nachrechnen. Nur unter Dachschrägen darf im Plan weniger stehen.`}),Z.jsx($,{title:`Darauf solltest du achten`,items:[...d.filter(e=>e.level===`hint`).map(e=>e.text),...s]}),Z.jsx($,{title:`Hier war deine KI unsicher`,items:c})]}),Z.jsx(D,{variant:`ghost`,className:`h-11 w-full rounded-xl lg:order-last lg:-mt-1.5`,onClick:r,children:`Andere Antwort einfügen`}),Z.jsxs(`div`,{className:`flex flex-col gap-2.5 max-lg:sticky max-lg:bottom-0 max-lg:-mx-5 max-lg:mt-auto max-lg:border-t max-lg:bg-background max-lg:px-5 max-lg:pt-3 max-lg:pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:max-lg:-mx-8 sm:max-lg:px-8 lg:mt-auto`,children:[h&&Z.jsxs(`p`,{className:`text-[13px] leading-snug text-pretty text-muted-foreground`,children:[`Deine Zeichnung „`,h,`“ bleibt gesichert. Am Zeichentisch holst du sie zurück.`]}),g&&_,!f.length&&Z.jsxs(D,{variant:g?`outline`:`default`,className:m(`h-12 rounded-xl px-5 text-[15px]`,`w-full`),onClick:i,children:[g?`Trotzdem einrichten`:`Wohnung einrichten`,` `,Z.jsx(S,{})]}),!g&&_]})]})]})}function ln(){let{close:e,done:t}=v.getState(),[n,r]=z.useState(``),[i,a]=z.useState(null),[o,s]=z.useState(null);b(!!o,()=>s(null)),z.useEffect(()=>{window.scrollTo(0,0)},[o]);let c=e=>{let t=rn(e);a(t.ok?null:t.reason),s(t.ok?t:null)},u=e=>{let{trace:n,notes:r,unsure:i,wrong:a}=o;l.getState().receive({...n,name:T(n.name)},[...a.length?[`Das passt nicht zu deinem Plan: ${a.join(`, `)}.`]:[],...r,...i.map(e=>`Hier war deine KI unsicher: ${e}`)],`ki`),e&&l.getState().finish(),t()};return Z.jsx(`main`,{className:`relative z-20 flex min-h-dvh flex-col bg-background text-foreground`,children:o?Z.jsx(N,{title:`Stimmt das so?`,text:`Vergleich die Zeichnung mit deinem Grundriss: Sind alle Räume, Türen und Fenster da?`,close:e,children:Z.jsx(cn,{got:o,again:()=>{r(``),s(null)},furnish:()=>u(!0),draw:()=>u(!1)})}):Z.jsx(N,{title:`Mit deiner KI erkennen`,text:`Claude oder ChatGPT liest deinen Grundriss, und die App baut daraus die Wohnung. Du brauchst nur dein eigenes KI-Konto und musst nichts einzeichnen.`,close:e,children:Z.jsxs(`div`,{className:`grid gap-5 lg:grid-cols-2 lg:gap-6`,children:[Z.jsx(on,{}),Z.jsx(sn,{text:n,setText:e=>{r(e),a(null)},error:i,read:c})]})})})}export{ln as Ask};