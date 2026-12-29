// Layout de impressão: uma coluna, sem tabelas, legível por sistemas de triagem (ATS). Gera o PDF e o DOCX.
import { textos, esc, lista, periodo } from './comum.mjs';
export default function ats(cv, idioma) {
  const t = textos[idioma], b = cv.basics;
  const item = (titulo, x, sub) => `<h3>${esc(titulo)}</h3><p class="m">${esc([periodo(x, idioma), ...sub].filter(Boolean).join(' | '))}</p>`;
  return `<!DOCTYPE html><html lang="${t.html}"><head><meta charset="utf-8"><title>${esc(b.name)}</title><style>
@page{size:210mm 297mm;margin:14mm 16mm}
body{font:10pt/1.38 Arial;color:#111;margin:0}
h1,h2,h3{font-family:Arial;text-indent:0}
h1{font-size:20pt;line-height:1.1;margin:0 0 2pt}
h2{font-size:11.5pt;margin-top:11pt;margin-bottom:4pt;margin-left:0;margin-right:0;padding-bottom:2pt;border-bottom:1pt solid #111;break-after:avoid}
h3{font-size:10.5pt;margin-top:7pt;margin-bottom:0;margin-left:0;margin-right:0;break-after:avoid}
p{margin:0 0 3pt}.m{color:#444;font-size:9pt;break-after:avoid}
ul{margin:2pt 0 0;padding-left:13pt}li{margin:0 0 1.5pt;break-inside:avoid}a{color:inherit;text-decoration:none}
</style></head><body>
<h1>${esc(b.name)}</h1><p><b>${esc(b.label)}</b></p>
<p>${esc(b.location.city)}, ${esc(b.location.region)} | <a href="mailto:${esc(b.email)}">${esc(b.email)}</a> | ${b.profiles.map((p) => `<a href="${esc(p.url)}">${esc(p.url.replace(/^https:\/\/(www\.)?/, ''))}</a>`).join(' | ')}</p>
<h2>${t.resumo}</h2><p>${esc(b.summary)}</p>
<h2>${t.exp}</h2>${cv.work.map((w) => item(`${w.position}, ${w.name}`, w, [w.location, w.description]) + lista(w.highlights)).join('')}
${cv.projects.length ? `<h2>${t.proj}</h2>${cv.projects.map((p) => item(p.name, p, [p.description]) + lista(p.highlights)).join('')}` : ''}
<h2>${t.skills}</h2>${cv.skills.map((s) => `<p><b>${esc(s.name)}:</b> ${esc(s.keywords.join(', '))}</p>`).join('')}
<h2>${t.edu}</h2>${cv.education.map((e) => `<p><b>${esc(e.studyType)}, ${esc(e.area)}</b>, ${esc(e.institution)}, ${esc(e.startDate)} – ${esc(e.endDate)}${e.note ? `<br>${esc(e.note)}` : ''}</p>`).join('')}
<h2>${t.lang}</h2><p>${cv.languages.map((l) => `${esc(l.language)}: ${esc(l.fluency)}`).join(' | ')}</p>
</body></html>`;
}
