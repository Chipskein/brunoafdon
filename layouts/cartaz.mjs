// Layout da landing page. Para mudar as cores, edite as variáveis em :root.
import { textos, esc, lista, periodo } from './comum.mjs';
const mesAbs = (s) => { const [a, m = 1] = s.split('-').map(Number); return a * 12 + m - 1; };
export default function landing(cv, idioma, { arquivo, hoje }) {
  const t = textos[idioma], b = cv.basics;
  const [titulo, foco] = b.label.split(' | ');
  const anoIni = Math.min(...cv.work.map((w) => +w.startDate.slice(0, 4)));
  const anoFim = +hoje.slice(0, 4) + 1;
  const ini = anoIni * 12, total = (anoFim - anoIni) * 12;
  const pct = (n) => ((n / total) * 100).toFixed(2) + '%';
  const anos = Array.from({ length: anoFim - anoIni }, (_, i) => anoIni + i);
  const barras = [...cv.work].reverse().map((w) => {
    const a = mesAbs(w.startDate) - ini, f = mesAbs(w.endDate ?? hoje) - ini + 1;
    return `<a class="linha${w.endDate ? '' : ' agora'}" href="#${esc(ancora(w.name))}"><b>${esc(w.name)}</b><span class="trilho"><i style="left:${pct(a)};width:${pct(f - a)}"></i></span></a>`;
  }).join('');
  const base = idioma === 'pt' ? '' : '../';
  return `<!DOCTYPE html><html lang="${t.html}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(b.name)}</title><meta name="description" content="${esc(b.label)}">
<meta property="og:title" content="${esc(b.name)}"><meta property="og:description" content="${esc(b.label)}">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..112,400..800&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#fff,#0e0e0e);--ink:light-dark(#0b0b0b,#f4f4f4);--soft:light-dark(#5c5c5c,#adadad);--line:light-dark(#d9d9d9,#333);--red:#e4002b}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:24px}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Archivo,"Helvetica Neue",Arial,sans-serif;overflow-x:clip}
a{color:inherit;text-underline-offset:4px}a:focus-visible{outline:3px solid currentColor;outline-offset:3px}
h1,h2,h3{font-stretch:112%;font-weight:800;line-height:1.05;margin:0;text-wrap:balance}
.band{padding:clamp(32px,5vw,72px) max(5vw,16px)}.band>*{max-width:1240px;margin-inline:auto}
.topo{background:var(--red);color:#fff;padding-top:12px}
nav{display:flex;flex-wrap:wrap;gap:4px 24px;margin-bottom:clamp(32px,5vw,64px)!important}nav a{display:flex;align-items:center;min-height:44px;font-weight:600}
nav a:last-child{margin-left:auto}
.hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:32px clamp(32px,6vw,96px);align-items:end}
h1{font-size:clamp(40px,5.4vw,72px);letter-spacing:-.02em}.cargo{font-size:clamp(19px,2vw,25px);line-height:1.25;font-weight:600;margin:20px 0 0}
.hero>p{margin:0;font-size:17px;max-width:66ch}
.quadro{background:#0b0b0b;color:#fff}.quadro h2{font-size:clamp(24px,2.6vw,34px);margin-bottom:24px}
.linha,.anos{display:grid;grid-template-columns:minmax(84px,150px) minmax(0,1fr);gap:16px;align-items:center;text-decoration:none}
.linha{min-height:48px;border-top:1px solid #3a3a3a}.linha:hover b{text-decoration:underline}
.trilho{position:relative;height:20px}.trilho i{position:absolute;inset-block:0;background:#fff}.agora i{background:var(--red)}
.anos div{display:flex;font-size:13px;font-variant-numeric:tabular-nums;color:#c4c4c4;padding-bottom:8px}.anos span{flex:1}
.sec{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:24px clamp(24px,5vw,72px);border-top:6px solid var(--ink);padding-top:20px}
.sec+.sec{margin-top:clamp(48px,6vw,88px)}.sec>h2{font-size:clamp(24px,2.6vw,34px)}
article+article{border-top:1px solid var(--line);margin-top:32px;padding-top:28px}
h3{font-size:clamp(20px,2vw,26px)}article p{margin:6px 0 0;color:var(--soft)}article p.papel{color:var(--ink);font-weight:600}
ul{margin:16px 0 0;padding-left:18px;max-width:72ch}li{margin-bottom:8px}li::marker{color:var(--red)}
.etapas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:20px}.etapas span{background:var(--ink);color:var(--bg);padding:14px 12px;font-weight:600;font-size:clamp(13px,1.4vw,16px)}.etapas span:last-child{background:var(--red);color:#fff}
dl{margin:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr)}dt,dd{margin:0;padding:12px 0;border-bottom:1px solid var(--line)}dt{font-weight:700;padding-right:16px}
footer{background:var(--red);color:#fff}footer h2{font-size:clamp(28px,4vw,52px)}footer p{display:flex;flex-wrap:wrap;gap:4px 28px;margin-top:20px}footer p a{display:flex;align-items:center;min-height:44px;font-weight:600}
@media(max-width:760px){.hero,.sec{grid-template-columns:minmax(0,1fr)}}
@media(max-width:520px){.anos span:nth-child(even){visibility:hidden}.anos span{flex:1 1 0;white-space:nowrap}.etapas{grid-template-columns:repeat(2,minmax(0,1fr))}nav a:last-child{margin-left:0}dl{grid-template-columns:minmax(0,1fr)}dt{border:0;padding-bottom:0}dd{padding-top:2px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style></head><body>
<header class="band topo"><nav><a href="${base}${arquivo}.pdf" download>${t.pdf}</a><a href="${base}${arquivo}.docx" download>${t.docx}</a><a href="${idioma === 'pt' ? 'en/index.html' : '../index.html'}">${t.outro}</a></nav>
<div class="hero"><div><h1>${esc(b.name)}</h1><p class="cargo">${esc(titulo)}${foco ? `<br>${esc(foco)}` : ''}</p></div><p>${esc(b.summary)}</p></div></header>
<section class="band quadro"><h2>${t.linha}</h2><div class="anos"><b></b><div>${anos.map((a) => `<span>${a}</span>`).join('')}</div></div><div>${barras}</div></section>
<main class="band">
<section class="sec"><h2>${t.exp}</h2><div>${cv.work.map((w) => `<article id="${esc(ancora(w.name))}"><h3>${esc(w.name)}</h3><p class="papel">${esc(w.position)}</p><p>${esc([periodo(w, idioma), w.location].join(', '))}</p>${w.description ? `<p>${esc(w.description)}</p>` : ''}${lista(w.highlights)}</article>`).join('')}</div></section>
${cv.projects.length ? `<section class="sec"><h2>${t.proj}</h2><div>${cv.projects.map((p) => `<article><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>${p.keywords ? `<div class="etapas">${p.keywords.map((k) => `<span>${esc(k)}</span>`).join('')}</div>` : ''}${lista(p.highlights)}</article>`).join('')}</div></section>` : ''}
<section class="sec"><h2>${t.skills}</h2><dl>${cv.skills.map((s) => `<dt>${esc(s.name)}</dt><dd>${esc(s.keywords.join(', '))}</dd>`).join('')}</dl></section>
<section class="sec"><h2>${t.edu}</h2><dl>${cv.education.map((e) => `<dt>${esc(e.startDate)} – ${esc(e.endDate)}</dt><dd>${esc(e.studyType)}, ${esc(e.area)}, ${esc(e.institution)}${e.note ? `<br>${esc(e.note)}` : ''}</dd>`).join('')}${cv.languages.map((l) => `<dt>${esc(l.language)}</dt><dd>${esc(l.fluency)}</dd>`).join('')}</dl></section>
</main>
<footer class="band"><h2>${t.contato}</h2><p><a href="mailto:${esc(b.email)}">${esc(b.email)}</a>${b.profiles.map((p) => `<a href="${esc(p.url)}">${esc(p.network)}</a>`).join('')}</p></footer>
</body></html>`;
}
const ancora = (s) => s.normalize('NFD').replace(/[^\w]+/g, '-').toLowerCase();
