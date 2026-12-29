// Humano: simples e em primeira pessoa. Usa `landing` e `story` dos dados; os detalhes técnicos abrem ao clicar.
// Para mostrar uma foto, preencha basics.image nos dados com o nome de um arquivo de assets/.
import { partes, pagina } from './base.mjs';
import { temaInicio, temaBotao, temaFim } from './tema.mjs';
import { esc, lista, periodo } from './comum.mjs';
export default (cv, idioma, o) => {
  const p = partes(cv, idioma, o), l = cv.landing, b = cv.basics;
  const mais = (h) => `<details><summary>${esc(l.detalhes)}</summary>${lista(h)}</details>`;
  return pagina(p, 'Nunito:wght@400;600;700;800', `
:root{color-scheme:light;--bg:#fff;--ink:#33302e;--soft:#6a6460;--marca:#ffd970;--bloco:#fff3cf}:root[data-tema=escuro]{color-scheme:dark;--bg:#1d1b22;--ink:#f0ece4;--soft:#b3aca4;--marca:#7a5c12;--bloco:#322c1c}
#tema{font:inherit;color:inherit;background:none;border:0;padding:0;min-height:44px;cursor:pointer;text-decoration:underline;text-underline-offset:4px}#tema:focus-visible{outline:2px solid;outline-offset:4px}
body{background:var(--bg);color:var(--ink);font-family:Nunito,"Trebuchet MS",Arial,sans-serif;font-size:18px;line-height:1.65}
.w{max-width:700px;margin:auto;padding:clamp(40px,8vw,88px) 20px 72px}
.foto{width:168px;height:168px;border-radius:50%;object-fit:cover;margin-bottom:24px}
h1{font-size:clamp(38px,6vw,54px);font-weight:800;letter-spacing:-.02em;margin-bottom:24px}h1 span{background:linear-gradient(transparent 64%,var(--marca) 64%,var(--marca) 94%,transparent 94%)}
.intro{font-size:clamp(18px,2.3vw,21px)}.intro+.intro{margin-top:14px}
.contato{gap:0 22px;margin-top:20px}.contato a,.leve a{font-weight:700;text-decoration-color:#f0b400;text-decoration-thickness:2px;text-underline-offset:5px}
.acoes{gap:4px 22px;font-size:16px;color:var(--soft)}.acoes a{text-underline-offset:4px}
section{margin-top:72px}h2{font-size:28px;font-weight:800;margin-bottom:8px}
article{margin-top:32px}h3{font-size:20px;font-weight:800}.sub{font-size:16px;color:var(--soft);margin-bottom:8px}
summary{display:inline-flex;align-items:center;min-height:44px;cursor:pointer;font-size:16px;font-weight:700;color:var(--soft);list-style:none}summary::-webkit-details-marker{display:none}summary::before{content:"+";width:20px;font-size:20px}details[open] summary::before{content:"–"}summary:hover{color:var(--ink)}summary:focus-visible{outline:2px solid;outline-offset:2px}
details ul{font-size:16.5px}li{margin-bottom:7px}li::marker{color:#e0a800}
.jeito{display:grid;grid-template-columns:1fr 1fr;gap:28px 36px;margin-top:24px}.jeito p{font-size:17px;margin-top:4px}@media(max-width:560px){.jeito{grid-template-columns:1fr}}
.usa p{margin-top:12px}.fim{background:var(--bloco);border-radius:20px;padding:clamp(24px,5vw,40px)}.fim .contato{margin-top:10px}`,
  `${temaInicio}<div class="w"><header>${b.image ? `<img class="foto" src="${idioma === 'pt' ? '' : '../'}${esc(b.image)}" width="168" height="168" alt="${esc(b.name)}">` : ''}<h1><span>${esc(l.ola)}</span></h1>${l.intro.map((x) => `<p class="intro">${esc(x)}</p>`).join('')}${p.contato}${p.acoes.replace('class="pri" ', '').replace('</p>', `<a href="3d/index.html">${esc(l.ver3d)}</a>${temaBotao(l)}</p>`)}</header>
<section><h2>${esc(l.comoTrabalho.titulo)}</h2><div class="jeito">${l.comoTrabalho.itens.map((x) => `<div><h3>${esc(x.titulo)}</h3><p>${esc(x.texto)}</p></div>`).join('')}</div></section>
<section><h2>${esc(l.trabalhos)}</h2>${cv.work.map((w) => `<article><h3>${esc(w.name)}</h3><p class="sub">${esc(w.position)}, ${periodo(w, idioma)}</p><p>${esc(w.story)}</p>${(w.links ?? []).map((k) => `<p class="leve"><a href="${esc(k.url)}">${esc(k.label)}</a></p>`).join('')}${mais(w.highlights)}</article>`).join('')}</section>
${cv.projects.length ? `<section><h2>${esc(l.projeto)}</h2>${cv.projects.map((x) => `<article><h3>${esc(x.name)}</h3><p>${esc(x.story)}</p>${mais(x.highlights)}</article>`).join('')}</section>` : ''}
<section class="usa"><h2>${esc(l.usa)}</h2>${l.tecnologias.map((s) => `<p><b>${esc(s.titulo)}:</b> ${esc(s.texto)}</p>`).join('')}</section>
<section class="usa"><h2>${esc(l.estudo)}</h2>${cv.education.map((e) => `<p><b>${esc(e.area)}</b><br>${esc(e.studyType)}, ${esc(e.institution)}, ${esc(e.startDate)} – ${esc(e.endDate)}${e.note ? `<br>${esc(e.note)}` : ''}</p>`).join('')}${cv.languages.map((x) => `<p><b>${esc(x.language)}:</b> ${esc(x.fluency)}</p>`).join('')}</section>
<section class="fim"><h2>${esc(l.fim)}</h2><p>${esc(l.fimTexto)}</p>${p.contato}</section></div>${temaFim}`);
};
