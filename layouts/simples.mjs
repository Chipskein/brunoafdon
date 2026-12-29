// Simples: uma coluna branca, só tipografia e espaço.
import { partes, pagina } from './base.mjs';
export default (cv, idioma, o) => { const p = partes(cv, idioma, o); return pagina(p, 'Figtree:wght@400;500;600;700', `
body{background:#fff;color:#1f2328;font-family:Figtree,Arial,sans-serif;font-size:17px}
.w{max-width:800px;margin:auto;padding:clamp(40px,9vw,104px) 20px 80px}
h1{font-size:clamp(34px,5vw,46px);font-weight:700;letter-spacing:-.02em}.cargo{font-size:20px;font-weight:500;margin-top:8px}.foco,.sub,.data,.idiomas{color:#626a73}.foco{font-size:18px}
.resumo{margin-top:28px}.contato{gap:0 24px;margin-top:16px}.contato a{color:#1558c0;text-underline-offset:4px}.acoes{gap:10px;margin-top:8px}.acoes a{padding:0 18px;border:1px solid #cfd5db;border-radius:8px;text-decoration:none;font-weight:500;font-size:16px}.acoes .pri{background:#1f2328;border-color:#1f2328;color:#fff}
section{margin-top:72px}h2{font-size:26px;padding-bottom:12px;border-bottom:1px solid #dfe3e7}
article{display:grid;grid-template-columns:170px 1fr;gap:4px 24px;margin-top:32px}.data{font-size:15px;padding-top:2px}h3{font-size:19px;font-weight:600}h3 span{color:#1558c0}h3 span::before{content:"· "}.sub{font-size:15px;margin-top:4px}ul{margin-top:12px;font-size:16px}li{margin-bottom:7px}li::marker{color:#a8b0b8}
.grupos>div{display:grid;grid-template-columns:170px 1fr;gap:4px 24px;margin-top:16px}h4{font-size:16px;font-weight:600}.tags{gap:0 6px;font-size:16px}.tags span:not(:last-child)::after{content:","}.idiomas{margin-top:28px;font-size:16px}
@media(max-width:600px){article,.grupos>div{grid-template-columns:1fr}}`, `<div class="w"><header>${p.nome}${p.resumo}${p.contato}${p.acoes}</header>${p.exp}${p.proj}${p.skills}${p.edu}</div>`); };
