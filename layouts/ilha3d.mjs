// Ilha 3D com visual de PS1 (baixa resolução, vértices presos à grade, 15 bits com dithering): cada trabalho é um lugar (campo `cena` nos dados). Sem WebGL, a página vira uma lista de texto.
import { readFileSync } from 'node:fs';
import { partes } from './base.mjs';
import { temaInicio, temaBotao, temaFim } from './tema.mjs';
import { esc, lista, periodo } from './comum.mjs';
export default (cv, idioma, o) => {
  const p = partes(cv, idioma, o), l = cv.landing, u = l.ilha, b = cv.basics, passos = [...cv.work].reverse();
  // logos embutidos na página: arquivo em assets/logos, nome no campo `logo` dos dados
  const logos = Object.fromEntries(cv.work.filter((w) => w.logo).map((w) => [w.cena, 'data:image/png;base64,' + readFileSync(new URL('../assets/logos/' + w.logo, import.meta.url)).toString('base64')]));
  const T = 'https://cdn.jsdelivr.net/npm/three@0.170.0';
  return `<!DOCTYPE html><html lang="${p.t.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(b.name)}</title><meta name="description" content="${esc(b.label)}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&family=VT323&display=swap">
<script type="importmap">{"imports":{"three":"${T}/build/three.module.min.js","orbita":"${T}/examples/jsm/controls/OrbitControls.js"}}</script>
${temaInicio}<style>
:root{color-scheme:light;--ceu:#bfe6f2;--cartao:#fff;--ink:#2f3336;--soft:#5d6468;--sec:#e9eef0}:root[data-tema=escuro]{color-scheme:dark;--ceu:#141b33;--cartao:#222a45;--ink:#f1f0ea;--soft:#b6bccb;--sec:#36405f}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--ceu);color:var(--ink);font:17px/1.6 Nunito,"Trebuchet MS",Arial,sans-serif}
h1,h2,p,ul{margin:0}h1,h2{font-family:VT323,Nunito,monospace;font-weight:400;line-height:1}canvas{image-rendering:pixelated}h1{font-size:50px}h2{font-size:40px}p+p{margin-top:12px}a{color:inherit;font-weight:700;text-decoration-color:#e0a800;text-decoration-thickness:2px;text-underline-offset:4px}
.sub{color:var(--soft);font-size:15.5px;margin:4px 0 12px}.links{display:flex;flex-wrap:wrap;gap:0 18px}.links a{min-height:44px;display:flex;align-items:center}
summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:700;color:var(--soft)}summary{list-style:none}summary::-webkit-details-marker{display:none}summary::before{content:"+";width:18px}details[open] summary::before{content:"–"}ul{padding-left:18px;font-size:15.5px}li{margin-bottom:6px}
button{font:400 22px VT323,Nunito,monospace;min-height:44px;padding:0 14px;border:2px solid var(--ink);border-radius:0;box-shadow:inset -3px -3px 0 #0002;background:var(--cartao);color:var(--ink);cursor:pointer}button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--ink);outline-offset:2px}button[aria-current=true],.ir{background:#ffd34d;color:#2f3336}.ir{margin-top:16px}
#painel{max-width:680px;margin:auto;padding:24px}#painel section{background:var(--cartao);border:3px solid var(--ink);padding:24px;margin-bottom:16px}canvas,#menu,#passos,.ir,.dica,#guia,#flip,.dir{display:none}
.v3{overflow:hidden;height:100%}html:has(.v3){height:100%}.v3 canvas{display:block;position:fixed;inset:0;cursor:grab}.v3 canvas:active{cursor:grabbing}.v3 .ir,.v3 .dir{display:inline-block}.dirigindo #passos{display:none!important}.dirigindo #guia{display:block;position:fixed;left:50%;bottom:24px;transform:translateX(-50%);width:max-content;max-width:min(560px,92vw);background:var(--cartao);border:2px solid var(--ink);padding:10px 18px;font-size:15.5px;text-align:center;pointer-events:none}.dirigindo #flip{display:block;position:fixed;right:32px;bottom:32px;font-size:26px;min-height:56px;background:#ffd34d;color:#2f3336;touch-action:manipulation}.dirigindo canvas{touch-action:none;cursor:crosshair}.dirigindo #painel{pointer-events:none}.v3 .dica{display:block;color:var(--soft);font-size:15.5px}
.v3 #painel{position:fixed;left:32px;top:96px;bottom:32px;width:390px;padding:0;margin:0;display:flex;flex-direction:column;justify-content:center;pointer-events:none}.v3 #painel>*{pointer-events:auto}.v3 #painel section{display:none;overflow:auto;margin:0;padding:28px}.v3 #painel section.on{display:block}
.v3 #passos{display:flex;gap:10px;margin-top:12px}.v3 #menu{position:fixed;top:20px;left:32px;right:32px;display:flex;gap:8px;overflow-x:auto;padding:4px}#menu button{flex:none}
@media(max-width:800px){.v3 .dica{display:none}.dirigindo #guia{bottom:12px}.dirigindo:has(#painel section.on) #guia{bottom:auto;top:72px}.dirigindo #flip{right:12px;bottom:auto;top:calc(50vh - 72px)}.v3 #painel{left:12px;right:12px;bottom:12px;top:auto;width:auto;max-height:50vh}.v3 #painel section{padding:20px}.v3 #menu{left:8px;right:8px;top:8px}h1{font-size:42px}h2{font-size:34px}body{font-size:16px}}
</style></head><body><canvas id="c" aria-hidden="true"></canvas>
<nav id="menu"><button data-i="0">${esc(u.inicio)}</button>${passos.map((w, i) => `<button data-i="${i + 1}">${esc(w.lugar)}</button>`).join('')}<button class="dir">${esc(u.dirigir)}</button>${temaBotao(l)}</nav><p id="guia" role="status"></p><button id="flip" type="button">${esc(u.flip)}</button>
<main id="painel"><section data-c="inicio"><h1>${esc(l.ola)}</h1><p style="margin-top:12px">${esc(l.intro[0])}</p><p class="dica">${esc(u.dica)}</p><button class="ir" data-i="1">${esc(u.comecar)}</button> <button class="dir" style="background:var(--sec);margin-top:16px">${esc(u.dirigir)}</button><p class="links"><a href="mailto:${esc(b.email)}">E-mail</a>${b.profiles.map((x) => `<a href="${esc(x.url)}">${esc(x.network)}</a>`).join('')}<a href="${o.simples}">${esc(u.simples)}</a></p></section>
${passos.map((w) => `<section data-c="${esc(w.cena)}"><h2>${esc(w.name)}</h2><p class="sub">${esc(w.position)}, ${periodo(w, idioma)}</p><p>${esc(w.story)}</p><details><summary>${esc(l.detalhes)}</summary>${lista(w.highlights)}</details></section>`).join('')}
<div id="passos"><button id="ant">${esc(u.anterior)}</button><button id="prox">${esc(u.proximo)}</button></div></main>
<script type="module">
import * as T from 'three';import { OrbitControls } from 'orbita';
const cv=document.getElementById('c');let r;try{r=new T.WebGLRenderer({canvas:cv,antialias:false})}catch{}
if(r){
document.body.classList.add('v3');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
r.setPixelRatio(1);r.shadowMap.enabled=true;r.shadowMap.type=T.BasicShadowMap;
const s=new T.Scene();s.background=new T.Color('#bfe6f2');s.fog=new T.Fog('#bfe6f2',75,190);
const amb=new T.HemisphereLight('#ffffff','#8fb58a',1.7);s.add(amb);
const sol=new T.DirectionalLight('#fff0cf',2.6);sol.position.set(-16,26,18);sol.castShadow=true;sol.shadow.mapSize.set(512,512);sol.shadow.bias=-.0006;sol.shadow.normalBias=.09;Object.assign(sol.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:80});s.add(sol);
const ruido=(n,b)=>{const d=new Uint8Array(n*n*4);let z=7;for(let i=0;i<n*n;i++){z=(z*16807)%2147483647;const q=255-Math.floor(z%5)*b;d.set([q,q,q,255],i*4)}const x=new T.DataTexture(d,n,n);x.wrapS=x.wrapT=T.RepeatWrapping;x.magFilter=x.minFilter=T.NearestFilter;x.needsUpdate=true;return x},tex=ruido(8,11),texG=ruido(32,9);texG.repeat.set(2,2);
const grade={value:new T.Vector2(160,120)},ps1=o=>{o.onBeforeCompile=h=>{h.uniforms.grade=grade;h.vertexShader='uniform vec2 grade;\\n'+h.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\\nif(gl_Position.w>0.)gl_Position.xy=floor(gl_Position.xy/gl_Position.w*grade+.5)/grade*gl_Position.w;');
h.fragmentShader=h.fragmentShader.replace('#include <dithering_fragment>','ivec2 pp=ivec2(gl_FragCoord.xy)&3;int bb[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);gl_FragColor.rgb=floor(gl_FragColor.rgb*23.+(float(bb[pp.y*4+pp.x])+.5)/16.)/23.;')};return o};
const mats={},m=c=>mats[c]??=new T.MeshLambertMaterial({color:c,flatShading:true,map:tex});
const por=(g,geo,c,x,y,z,ry=0)=>{const o=new T.Mesh(geo,m(c));o.position.set(x,y,z);o.rotation.y=ry;o.castShadow=o.receiveShadow=true;g.add(o);return o};
const cx=(g,w,h,d,c,x,y,z,ry)=>por(g,new T.BoxGeometry(w,h,d),c,x,y+h/2,z,ry);
const cl=(g,a,b,h,c,x,y,z,n=14)=>por(g,new T.CylinderGeometry(a,b,h,Math.min(n,7)),c,x,y+h/2,z);
const telhado=(g,w,h,d,c,x,y,z)=>{const f=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(0,h)]);return por(g,new T.ExtrudeGeometry(f,{depth:d,bevelEnabled:false}),c,x,y,z-d/2)};
const arv=(g,x,z,e=1)=>{cl(g,.12*e,.16*e,.7*e,'#8a5a3c',x,0,z,6);for(const[i,h]of[[0,.6],[1,1.25],[2,1.85]])por(g,new T.ConeGeometry((1-.24*i)*e,1.2*e,5),i%2?'#4d9a5b':'#438a52',x,(h+.55)*e,z)};
const mar=new T.Mesh(new T.CircleGeometry(150,24),new T.MeshLambertMaterial({color:'#45aecb',map:(()=>{const x=ruido(32,14);x.repeat.set(26,26);return x})()}));mar.rotation.x=-Math.PI/2;mar.position.y=-.9;mar.receiveShadow=true;s.add(mar);
const terra=new T.Group();s.add(terra);
const disco=(a,b,h,c,y,k)=>{const g=new T.CylinderGeometry(a,b,h,18),q=g.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),z=q.getZ(i),n=Math.atan2(z,x),f=1+k*(Math.sin(n*3+1)+.6*Math.sin(n*5));q.setX(i,x*f);q.setZ(i,z*f)}g.computeVertexNormals();const o=por(terra,g,c,0,y,0);o.castShadow=false;o.renderOrder=-3;o.material=o.material.clone();o.material.map=texG};
disco(15.6,16.4,1,'#f3dda6',-.72,.025);disco(14.3,14.7,.7,'#92c96f',-.35,.025);
const via=new T.Mesh(new T.RingGeometry(3.8,5.2,14),m('#e9d6ac').clone());via.renderOrder=-2;Object.assign(via.material,{depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-40});via.rotation.x=-Math.PI/2;via.position.y=.05;via.receiveShadow=true;terra.add(via);
const arvs=[[0,0,1.2],[-1.6,1.2,.9],[1.7,-.9,.95],[.8,1.9,.7],[-1.3,-1.6,.8],[-12.2,-1,1.1],[-11.6,-3,.8],[0,-11.8,1.2],[1.8,-12.2,.9],[-2.2,-11.4,.8],[12,1.6,1],[11.6,3.4,.75],[-3.2,12,.9],[6.9,9.6,.9],[-12,2.4,.8]];for(const[x,z,e]of arvs)arv(terra,x,z,e);
const lug={},novo=(n,x,z)=>{const g=new T.Group();g.position.set(x,0,z);g.userData.n=n;s.add(g);return lug[n]=g};
// escola
let g=novo('escola',-6.6,-7);cx(g,5,2.3,2.4,'#f7ead2',0,0,0);telhado(g,5.5,1.1,2.9,'#d9634c',0,2.3,0);cx(g,1.6,3.5,1.6,'#fff6e4',0,0,.7);por(g,new T.ConeGeometry(1.4,1.2,4),'#d9634c',0,4.1,.7,Math.PI/4);cx(g,.7,1.2,.1,'#4a7fa7',0,.25,1.52);
for(const x of[-1.9,-1.2,1.2,1.9])cx(g,.45,.75,.08,'#4a7fa7',x,.9,1.2);cx(g,1.6,.25,.9,'#cfd6da',0,0,1.95);const ra=cx(g,2.2,.12,.9,'#dfe5e8',1.85,.07,1.95);ra.rotation.z=-.115;cl(g,.05,.05,3.4,'#cfd6da',-3,0,1.6,6);const band=cx(g,1,.6,.04,'#ffd34d',-2.5,2.7,1.6);
// fazenda
g=novo('fazenda',-7.6,5.6);cx(g,2.6,1.9,2.4,'#cf4f41',-1.2,0,-1.6);telhado(g,3,1.2,2.8,'#f4f0e8',-1.2,1.9,-1.6);cx(g,1.1,1.3,.08,'#f4f0e8',-1.2,0,-.38);cl(g,.65,.65,2.8,'#dfe5e8',.9,0,-1.9);por(g,new T.SphereGeometry(.65,7,3,0,6.3,0,1.57),'#b9c4ca',.9,2.8,-1.9);
for(let i=0;i<5;i++){cx(g,3.8,.14,.34,'#a9764a',.4,0,.5+i*.62);for(let j=0;j<8;j++)por(g,new T.ConeGeometry(.15,.42,5),i%2?'#f2c84b':'#5fa84f',-1.2+j*.46,.34,.5+i*.62)}
cl(g,.09,.16,3.6,'#f4f0e8',2.6,0,-1.6,8);const pas=new T.Group();pas.position.set(2.6,3.6,-1.4);g.add(pas);for(let i=0;i<4;i++){const h=new T.Group();h.rotation.z=i*Math.PI/2;cx(h,.24,1.3,.05,'#ffffff',0,.1,0);pas.add(h)}
const trator=new T.Group();g.add(trator);cx(trator,.9,.4,.5,'#3f8f4f',0,.3,0);cx(trator,.42,.5,.46,'#ffd34d',-.2,.7,0);for(const[x,q]of[[-.28,.32],[.34,.2]])for(const z of[-.32,.32]){const k=cl(trator,q,q,.14,'#33383b',x,q-.07,z,12);k.rotation.x=Math.PI/2}trator.position.set(0,0,3.75);
// loja
g=novo('loja',1.6,8.6);cx(g,3.4,2.2,2.2,'#f6b7a6',-.6,0,-.4);cx(g,3.7,.25,2.5,'#fff6e4',-.6,2.2,-.4);cx(g,1.5,1.1,.08,'#bfe6f2',-1.2,.6,.72);cx(g,.75,1.5,.08,'#7a5140',.4,0,.72);for(let i=0;i<8;i++){const t=cx(g,.43,.08,1,i%2?'#ffffff':'#d9527a',-2.1+i*.43,1.72,1.15);t.rotation.x=.32}
cl(g,.05,.05,1.5,'#8f9aa0',1.7,0,.9,6);const pol=cl(g,.22,.22,.9,'#ffffff',1.7,1.3,.9);for(let i=0;i<3;i++){const t=por(g,new T.TorusGeometry(.225,.05,4,7),['#d9527a','#3f78c9','#d9527a'][i],1.7,1.5+i*.26,.9);t.rotation.set(1.3,.2,0)}cx(g,1.2,.12,.4,'#a9764a',-3,.4,.9);for(const x of[-3.4,-2.6])cx(g,.1,.4,.3,'#7a5140',x,0,.9);
// indústria
g=novo('industria',7.4,-5.6);cx(g,4.4,2,3,'#dfe5e8',-.4,0,0);for(let i=0;i<3;i++){const f=new T.Shape([new T.Vector2(0,0),new T.Vector2(1.46,0),new T.Vector2(0,1)]);por(g,new T.ExtrudeGeometry(f,{depth:3,bevelEnabled:false}),'#5a86a8',-2.6+i*1.466,2,-1.5)}cx(g,1.3,1.3,.08,'#ffd34d',-1.6,0,1.52);cx(g,1.3,1.3,.08,'#ffd34d',.2,0,1.52);cl(g,.26,.36,4.4,'#d9634c',1.3,0,-1);cl(g,.29,.29,.5,'#ffffff',1.3,3.6,-1);
for(const z of[-.8,.9]){cl(g,.75,.75,2.6,'#f4f0e8',3,0,z);por(g,new T.ConeGeometry(.8,.6,7),'#b9c4ca',3,2.9,z)}for(const[x,y,z]of[[-2.5,0,2.4],[-1.8,0,2.5],[-2.2,.6,2.45]])cx(g,.6,.6,.6,'#c9935c',x,y,z);
const fum=[0,1,2,3].map(()=>{const f=new T.Mesh(new T.IcosahedronGeometry(.42,0),new T.MeshLambertMaterial({color:'#fff',flatShading:true}));g.add(f);return f});
// barco
g=novo('navio',15.4,10.6);g.position.y=-.85;g.rotation.y=-.5;const casco=new T.Shape();casco.moveTo(-2.6,-.9);casco.lineTo(1.4,-.9);casco.quadraticCurveTo(2.7,-.6,3.3,0);casco.quadraticCurveTo(2.7,.6,1.4,.9);casco.lineTo(-2.6,.9);
const ext=(h,c,y,e)=>{const k=por(g,new T.ExtrudeGeometry(casco,{depth:h,bevelEnabled:false,curveSegments:2}),c,0,y,0);k.rotation.x=-Math.PI/2;k.scale.set(e,e,1)};ext(.5,'#c94b3d',-.15,.93);ext(.65,'#2f5f8f',.35,1);ext(.12,'#fff6e4',1,1.03);
cx(g,1.5,1.3,1.2,'#ffffff',-1,1.1,0);cx(g,1.75,.16,1.45,'#ffd34d',-1,2.4,0);cx(g,.06,.5,.9,'#4a7fa7',-.23,1.6,0);cl(g,.06,.08,2.8,'#8a5a3c',.9,1.1,0,6);const lan=cl(g,.04,.05,2.2,'#8a5a3c',1.5,1.9,0,6);lan.rotation.z=-1;const radar=cx(g,.8,.12,.12,'#5d6468',-1,2.85,0);cl(g,.04,.04,.4,'#5d6468',-1,2.5,0,6);
const rede=por(g,new T.IcosahedronGeometry(.42,0),'#6fb5a0',2.35,1.75,0);
// caminhão, nuvens, peixes
const cam=new T.Group();s.add(cam);// kei truck: cabine reta, caçamba baixa e carga de caixas
{const lat=new T.Shape([[.14,.3],[.98,.3],[1,.74],[.8,1.3],[.14,1.3]].map(q=>new T.Vector2(...q))),BR='#f7f5ee',VD='#35505f',CZ='#aeb6b8',PT='#2b2f31';por(cam,new T.ExtrudeGeometry(lat,{depth:.84,bevelEnabled:false}),BR,0,0,-.42);
cx(cam,.7,.05,.88,BR,.46,1.28,0);cx(cam,.03,.46,.7,VD,.915,.79,0).rotation.z=.34;for(const z of[-.425,.425]){cx(cam,.44,.36,.02,VD,.47,.82,z);cx(cam,.3,.03,.02,PT,.36,.68,z);cx(cam,.05,.14,.1,PT,.84,.86,z*1.17)}
cx(cam,.05,.12,.86,PT,1,.28,0);cx(cam,.03,.1,.3,CZ,1.005,.42,0);for(const z of[-.29,.29]){cx(cam,.04,.15,.17,'#ffe9a8',1,.5,z);cx(cam,.03,.06,.1,'#e8743b',1.02,.4,z*1.25)}
cx(cam,1.95,.1,.6,PT,-.02,.22,0);cx(cam,1.14,.06,.88,CZ,-.46,.4,0);for(const z of[-.42,.42])cx(cam,1.14,.24,.05,BR,-.46,.44,z);cx(cam,.05,.24,.88,BR,-1.02,.44,0);cx(cam,.04,.5,.84,CZ,.08,.44,0);for(const z of[-.3,.3])cx(cam,.03,.09,.14,'#d23b34',-1.05,.34,z);
for(const[x,y,z,c]of[[-.24,.46,-.18,'#c9935c'],[-.24,.46,.2,'#b67f4a'],[-.68,.46,.02,'#c9935c']])cx(cam,.34,.32,.34,c,x,y,z);for(const[x,z,c]of[[-.76,-.06,'#e8743b'],[-.62,.08,'#f2c84b'],[-.66,-.08,'#5fa84f']])cx(cam,.12,.1,.12,c,x,.78,z);
for(const x of[-.62,.6])for(const z of[-.38,.38]){const k=cl(cam,.2,.2,.13,PT,x,.135,z,7);k.rotation.x=Math.PI/2;const q=cl(cam,.09,.09,.15,CZ,x,.125,z,6);q.rotation.x=Math.PI/2}cam.scale.setScalar(1.12)}
// corpo separado do caminhão: gira no backflip sem mexer na posição de quem dirige
const corpo=new T.Group();corpo.add(...cam.children);cam.add(corpo);const po=[0,1,2,3,4,5,6,7].map(()=>{const q=cx(s,.26,.26,.26,'#efe3c4',0,-9,0);q.castShadow=false;return q});let salto=-1,pouso=1;const flip=()=>{if(dir&&salto<0)salto=0};
const nuv=[[-14,10,-14],[9,12,-18],[20,10,-6],[-22,11,2]].map(([x,y,z])=>{const n=new T.Group();n.position.set(x,y,z);for(const[a,b,e]of[[0,0,1.3],[1.3,-.1,1],[-1.3,-.15,.9],[.4,.6,.9]]){const k=por(n,new T.IcosahedronGeometry(e,0),'#ffffff',a,b,0);k.castShadow=false}s.add(n);return n});
const ped=[[17,-.9,-6],[-17.5,-.9,7],[-16.8,-.9,9]].map(([x,y,z],i)=>por(s,new T.DodecahedronGeometry(1.1-i*.2),'#9aa5a8',x,y,z,i));
// placas com os logos: largura, altura, x, y, z
const LG=${JSON.stringify(logos)},placas=[];for(const[n,[w,h,x,y,z]]of Object.entries({escola:[1.4,1.4,0,1.72,1.56],fazenda:[1.15,1.15,-1.2,1.42,-.13],loja:[1.35,1.35,-.6,2.45,.72],industria:[3.9,1.35,-.4,2,1.56],navio:[1.36,.8,-1,1.42,.64]})){if(!LG[n])continue;cx(lug[n],w+.16,h+.16,.1,'#fbfaf5',x,y-.08,z);const x2=new T.TextureLoader().load(LG[n]);x2.colorSpace=T.SRGBColorSpace;x2.magFilter=x2.minFilter=T.NearestFilter;x2.generateMipmaps=false;const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:x2,emissiveMap:x2,emissive:'#000',polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-60}));o.position.set(x,y+h/2,z+.1);lug[n].add(o);placas.push(o.material)}
// noite
const est=new T.BufferGeometry(),ps=[];for(let i=0;i<420;i++){const a=i*2.39996,h=.02+(i*.618%1)*.9,q=Math.sqrt(1-h*h);ps.push(Math.cos(a)*q*170,h*170-25,Math.sin(a)*q*170)}est.setAttribute('position',new T.Float32BufferAttribute(ps,3));const ceu=new T.Points(est,new T.PointsMaterial({color:'#fff6da',size:1,sizeAttenuation:false,fog:false}));s.add(ceu);
const lua=new T.Mesh(new T.SphereGeometry(5,8,6),new T.MeshBasicMaterial({color:'#fff3cc',fog:false}));lua.position.set(34,24,-95);s.add(lua);
const farol=new T.SpotLight('#ffe2a0',0,11,.55,.6,1.2);farol.position.set(1.05,.6,0);farol.target.position.set(6,0,0);corpo.add(farol,farol.target);
const fachos=[-.29,.29].map(z=>{const o=new T.Mesh(new T.ConeGeometry(.5,2.6,6,1,true),new T.MeshBasicMaterial({color:'#ffdf8a',transparent:true,opacity:.2,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));o.rotation.z=Math.PI/2-.13;o.position.set(2.32,.41,z);corpo.add(o);return o});
const lamp=Object.entries({escola:[0,1.8,3],fazenda:[-1.2,2,1],loja:[-.6,1.6,2.6],industria:[-.7,1.8,3],navio:[.6,2.3,1.6]}).map(([n,q])=>{const z=new T.PointLight('#ffc766',0,8,1.4);z.position.set(...q);lug[n].add(z);return z});
const tema=()=>{const n=document.documentElement.dataset.tema==='escuro',c=n?'#141b33':'#bfe6f2';s.background.set(c);s.fog.color.set(c);amb.intensity=n?.75:1.7;amb.color.set(n?'#8fa3e0':'#ffffff');amb.groundColor.set(n?'#2c3a52':'#8fb58a');sol.intensity=n?1.1:2.6;sol.color.set(n?'#a9bcff':'#fff0cf');mar.material.color.set(n?'#24507f':'#45aecb');ceu.visible=lua.visible=n;farol.intensity=n?95:0;fachos.forEach(o=>o.visible=n);m('#ffe9a8').emissive.set(n?'#ffe9a8':'#000000');m('#ffe9a8').emissiveIntensity=1.6;m('#d23b34').emissive.set(n?'#ff2a1c':'#000000');lamp.forEach(z=>z.intensity=n?14:0);placas.forEach(z=>z.emissive.set(n?'#8c8c8c':'#000000'));for(const q of['#4a7fa7','#bfe6f2']){m(q).emissive.set(n?'#ffc14d':'#000000');m(q).emissiveIntensity=n?.95:0}};addEventListener('tema',tema);tema();
s.traverse(o=>{if(o.isMesh)ps1(o.material)});
// câmera e navegação
const k=new T.PerspectiveCamera(34,1,.1,300),oc=new OrbitControls(k,cv);oc.enablePan=false;oc.enableDamping=true;oc.minDistance=9;oc.maxDistance=110;oc.maxPolarAngle=1.42;
const sec=[...document.querySelectorAll('#painel section')],nomes=sec.map(x=>x.dataset.c),bts=[...document.querySelectorAll('#menu button')],ant=document.getElementById('ant'),prox=document.getElementById('prox');
let at=0,indo=true;const alvo=new T.Vector3(),pos=new T.Vector3();
const mirar=()=>{const peq=innerWidth<=800,n=nomes[at],e=peq?1.35:1;if(at&&lug[n]){alvo.copy(lug[n].position);alvo.y=1.3;pos.set(4.5,6.2,14).multiplyScalar(e).add(alvo)}else{alvo.set(2.5,0,1);pos.set(6,26,42).multiplyScalar(peq?1.95:1)}};
const guia=document.getElementById('guia'),TX=${JSON.stringify({ d: u.dicaDirigir, v: u.visitados, c: u.completo }).replace(/</g, '\\u003c')},vis=new Set(),pulo={};
let dir=false,perto='',livre=true,ponta=null,vel=new T.Vector2();const tecla={};
const guiar=()=>guia.textContent=vis.size===nomes.length-1?TX.c:vis.size?vis.size+'/'+(nomes.length-1)+' '+TX.v:TX.d;
const caixas=[[-6.6,-6.3,2.6,1.9],[-7.2,4,2.9,1.3],[1,8.3,1.9,1.3],[7,-5.4,2.4,1.7],[10.4,-5.5,.8,1.8]],folga=.62;
const bate=(x,z)=>Math.hypot(x,z)>13.4||caixas.some(([a,b,w,h])=>Math.abs(x-a)<w+folga&&Math.abs(z-b)<h+folga)||arvs.some(([a,b,e])=>Math.hypot(x-a,z-b)<.25*e+folga*.8);
const dirigir=()=>{dir=true;livre=false;perto='';at=0;oc.enabled=false;document.body.classList.add('dirigindo');sec.forEach(x=>x.classList.remove('on'));bts.forEach(x=>x.setAttribute('aria-current',x.classList.contains('dir')));if(bate(cam.position.x,cam.position.z))cam.position.set(4.5,.02,0);guiar();document.activeElement?.blur()};
document.querySelectorAll('.dir').forEach(x=>x.addEventListener('click',dirigir));
const ir=(i,ja)=>{dir=false;ponta=null;oc.enabled=true;document.body.classList.remove('dirigindo');at=Math.max(0,Math.min(nomes.length-1,i));sec.forEach((x,j)=>{x.classList.toggle('on',j===at);x.scrollTop=0});bts.forEach((x,j)=>x.setAttribute('aria-current',j===at));bts[at].scrollIntoView({block:'nearest',inline:'center'});ant.disabled=at===0;ant.style.visibility=at?'':'hidden';prox.style.visibility=at&&at<nomes.length-1?'':'hidden';if(at)pulo[nomes[at]]=1;mirar();indo=true;if(ja||calmo){k.position.copy(pos);oc.target.copy(alvo);indo=false}history.replaceState(null,'',at?'#'+nomes[at]:location.pathname+location.search)};
document.addEventListener('click',e=>{const x=e.target.closest('[data-i]');if(x)ir(+x.dataset.i)});ant.onclick=()=>ir(at-1);prox.onclick=()=>ir(at+1);
const TC={ArrowUp:'c',w:'c',ArrowDown:'b',s:'b',ArrowLeft:'e',a:'e',ArrowRight:'d',d:'d'},qual=e=>TC[e.key.length===1?e.key.toLowerCase():e.key];addEventListener('keyup',e=>{tecla[qual(e)]=false});addEventListener('blur',()=>{for(const q in tecla)tecla[q]=false;ponta=null});
addEventListener('keydown',e=>{if(dir){if(e.key==='Escape')return ir(0);if(e.key===' '){e.preventDefault();return flip()}const q=qual(e);if(q&&!e.ctrlKey&&!e.metaKey){tecla[q]=true;e.preventDefault()}return}if(e.key==='ArrowRight')ir(at+1);if(e.key==='ArrowLeft')ir(at-1)});oc.addEventListener('start',()=>indo=false);cv.addEventListener('wheel',()=>{if(!dir)indo=false},{passive:true});
document.getElementById('flip').addEventListener('click',flip);const chao=new T.Plane(new T.Vector3(0,1,0),0),ptc=new T.Vector3();const raio=new T.Raycaster(),v=new T.Vector2(),achar=e=>{v.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);raio.setFromCamera(v,k);let o=raio.intersectObjects(Object.values(lug),true)[0]?.object;while(o&&!o.userData.n)o=o.parent;return o?.userData.n};
let dx,dy;cv.addEventListener('pointerdown',e=>{dx=e.clientX;dy=e.clientY;if(dir){ponta=[dx,dy];cv.setPointerCapture(e.pointerId)}});cv.addEventListener('pointercancel',()=>ponta=null);cv.addEventListener('pointerup',e=>{if(dir){ponta=null;return}if(Math.hypot(e.clientX-dx,e.clientY-dy)<6){const n=achar(e);if(n)ir(nomes.indexOf(n))}});cv.addEventListener('pointermove',e=>{if(dir){if(ponta)ponta=[e.clientX,e.clientY];return}if(!e.buttons)cv.style.cursor=achar(e)?'pointer':''});
const tam=()=>{const w=innerWidth,h=innerHeight;const z=w>800?Math.max(2,Math.round(h/260)):2,lw=Math.ceil(w/z),lh=Math.ceil(h/z);r.setSize(lw,lh,false);grade.value.set(lw/2,lh/2);cv.style.width=w+'px';cv.style.height=h+'px';k.aspect=w/h;w>800?k.setViewOffset(w,h,-200,0,w,h):k.setViewOffset(w,h,0,h*.2,w,h);k.updateProjectionMatrix();mirar();indo=true};
addEventListener('resize',tam);const chegada=location.hash.slice(1);tam();ir(Math.max(0,nomes.indexOf(chegada)),true);if(chegada==='dirigir')dirigir();
const rl=new T.Clock();let tp=2;r.setAnimationLoop(()=>{const d=Math.min(rl.getDelta(),.05);if(!calmo)tp+=d;
if(salto>=0){salto+=d/1.05;if(salto>=1){salto=-1;pouso=0}}{const q=Math.max(0,salto),e=q*q*(3-2*q)*Math.PI*2,h=.62;corpo.rotation.z=e;corpo.position.set(h*Math.sin(e),h*(1-Math.cos(e))+q*(1-q)*8.4+.06,0)}
if(pouso<1){pouso=Math.min(1,pouso+d*2.2);const q=Math.sin(pouso*Math.PI)*.22*(1-pouso);corpo.scale.set(1+q*.5,1-q,1+q*.5);po.forEach((o,i)=>{const a=i*.785,z=.7+pouso*1.5;o.position.set(cam.position.x+Math.cos(a)*z,.15+Math.sin(pouso*Math.PI)*.5,cam.position.z+Math.sin(a)*z);o.scale.setScalar(Math.max(.01,1-pouso));o.visible=pouso<1})}
if(livre){const a=tp*.22;cam.position.set(Math.cos(a)*4.5,.02,Math.sin(a)*4.5);cam.rotation.y=-a-Math.PI/2}
if(dir){let x=(tecla.d?1:0)-(tecla.e?1:0),z=(tecla.b?1:0)-(tecla.c?1:0);if(ponta){v.set(ponta[0]/innerWidth*2-1,1-ponta[1]/innerHeight*2);raio.setFromCamera(v,k);const h=raio.ray.intersectPlane(chao,ptc);if(h){x=h.x-cam.position.x;z=h.z-cam.position.z;if(Math.hypot(x,z)<.5)x=z=0}}
const n=Math.hypot(x,z)||1,f=1-Math.exp(-d*6);vel.x+=(x/n*6-vel.x)*f;vel.y+=(z/n*6-vel.y)*f;const c=cam.position;if(bate(c.x+vel.x*d,c.z))vel.x=0;else c.x+=vel.x*d;if(bate(c.x,c.z+vel.y*d))vel.y=0;else c.z+=vel.y*d;
if(vel.length()>.4){const g=Math.atan2(-vel.y,vel.x);let q=g-cam.rotation.y;q=Math.atan2(Math.sin(q),Math.cos(q));cam.rotation.y+=q*Math.min(1,d*9)}
let achou='',md=99;for(const q in lug){const e=Math.hypot(lug[q].position.x-c.x,lug[q].position.z-c.z);if(e<(q==='navio'?8.2:4.9)+(q===perto?1.2:0)&&e<md){md=e;achou=q}}if(achou!==perto){perto=achou;sec.forEach(q=>q.classList.toggle('on',q.dataset.c===achou));if(achou){vis.add(achou);pulo[achou]=1;guiar()}}
alvo.copy(c);alvo.y=.6+(salto>0?salto*(1-salto)*7:0);let af=1;if(perto){const b=perto==='navio';alvo.lerp(ptc.copy(lug[perto].position).setY(1),b?.62:.35);af=(b?1.75:1.3)*(innerWidth<=800?1.15:1)}pos.set(alvo.x+1,8*af,alvo.z+11*af);indo=true}
for(const q in pulo){pulo[q]=Math.max(0,pulo[q]-d*1.4);const y=calmo?0:Math.sin((1-pulo[q])*12)*pulo[q]*.09;lug[q].scale.set(1-y*.5,1+y,1-y*.5)}
pas.rotation.z=tp*.9;trator.position.x=Math.sin(tp*.35)*1.8;trator.rotation.y=Math.cos(tp*.35)>0?0:Math.PI;const nb=lug.navio;nb.position.y=-.85+Math.sin(tp*1.3)*.1;nb.rotation.z=Math.sin(tp*1.1)*.035;radar.rotation.y=tp*2;band.rotation.y=Math.sin(tp*2)*.12;
fum.forEach((f,i)=>{const q=(tp*.22+i/4)%1;f.position.set(1.3+q*1.3,4.6+q*3,-1);f.scale.setScalar(.4+q*1.1*(1-q*.6))});nuv.forEach((n,i)=>n.position.x+=calmo?0:d*(.15+i*.04));for(const n of nuv)if(n.position.x>34)n.position.x=-34;
if(indo){const q=1-Math.exp(-d*3.2);k.position.lerp(pos,q);oc.target.lerp(alvo,q);if(k.position.distanceTo(pos)<.03)indo=false}oc.update();r.render(s,k)});
}
</script>${temaFim}</body></html>`;
};
