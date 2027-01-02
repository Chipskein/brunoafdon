// Partes de HTML compartilhadas pelas landings. Cada estilo define só a ordem e o CSS.
import { textos, esc, lista, periodo } from './comum.mjs';
export function partes(cv, idioma, { arquivo }) {
  const t = textos[idioma], b = cv.basics, base = idioma === 'pt' ? '' : '../';
  const [cargo, foco] = b.label.split(' | ');
  const tags = (k) => `<p class="tags">${k.map((x) => `<span>${esc(x)}</span>`).join(' ')}</p>`;
  return {
    t, b,
    nome: `<h1>${esc(b.name)}</h1><p class="cargo">${esc(cargo)}</p><p class="foco">${esc(foco ?? '')}</p>`,
    resumo: `<p class="resumo">${esc(b.summary)}</p>`,
    contato: `<p class="contato">${b.profiles.map((p) => `<a href="${esc(p.url)}">${esc(p.network)}</a>`).join('')}<a href="mailto:${esc(b.email)}">${esc(b.email)}</a></p>`,
    acoes: `<p class="acoes"><a class="pri" href="${base}${arquivo}.pdf" download>${t.pdf}</a><a href="${base}${arquivo}.docx" download>${t.docx}</a><a href="${idioma === 'pt' ? 'en/index.html' : '../index.html'}">${t.outro}</a></p>`,
    menu: `<nav><a href="#exp">${t.exp}</a>${cv.projects.length ? `<a href="#proj">${t.proj}</a>` : ''}<a href="#skills">${t.skills}</a><a href="#edu">${t.edu}</a></nav>`,
    exp: `<section id="exp"><h2>${t.exp}</h2>${cv.work.map((w) => `<article><p class="data">${periodo(w, idioma)}</p><div><h3>${esc(w.position)} <span>${esc(w.name)}</span></h3><p class="sub">${esc([w.location, w.description].filter(Boolean).join(' · '))}</p>${lista(w.highlights)}</div></article>`).join('')}</section>`,
    proj: !cv.projects.length ? '' : `<section id="proj"><h2>${t.proj}</h2>${cv.projects.map((p) => `<article><p class="data">${periodo(p, idioma)}</p><div><h3>${esc(p.name)}</h3><p class="sub">${esc(p.description)}</p>${lista(p.highlights)}</div></article>`).join('')}</section>`,
    skills: `<section id="skills"><h2>${t.skills}</h2><div class="grupos">${cv.skills.map((s) => `<div><h4>${esc(s.name)}</h4>${tags(s.keywords)}</div>`).join('')}</div></section>`,
    edu: `<section id="edu"><h2>${t.edu}</h2>${cv.education.map((e) => `<article><p class="data">${esc(e.startDate)} – ${esc(e.endDate)}</p><div><h3>${esc(e.area)}</h3><p class="sub">${esc(e.studyType)}, ${esc(e.institution)}</p>${e.note ? `<p>${esc(e.note)}</p>` : ''}</div></article>`).join('')}<p class="idiomas">${cv.languages.map((l) => `<b>${esc(l.language)}</b>: ${esc(l.fluency)}`).join('<br>')}</p></section>`,
  };
}
export const pagina = (p, fonte, css, corpo) => `<!DOCTYPE html><html lang="${p.t.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.b.name)}</title><meta name="description" content="${esc(p.b.label)}"><meta property="og:title" content="${esc(p.b.name)}"><meta property="og:description" content="${esc(p.b.label)}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${fonte}&display=swap">
<style>*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:32px}body{margin:0;line-height:1.6;overflow-wrap:anywhere}h1,h2,h3,h4,p,ul{margin:0}h1,h2,h3{line-height:1.2;text-wrap:balance}a{color:inherit}a:focus-visible{outline:2px solid currentColor;outline-offset:4px}ul{padding-left:18px}.contato,.acoes,.tags{display:flex;flex-wrap:wrap}.contato a,.acoes a{display:inline-flex;align-items:center;min-height:44px}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
${css}</style></head><body>${corpo}</body></html>`;
