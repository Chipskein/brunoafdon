// Escuro: apresentação fixa à esquerda, conteúdo rolando à direita.
import { partes, pagina } from './base.mjs';
export default (cv, idioma, o) => { const p = partes(cv, idioma, o); return pagina(p, 'Sora:wght@400;600;700&family=Figtree:wght@400;500;600', `
:root{color-scheme:dark}body{background:#17151f;color:#bdb8cb;font-family:Figtree,Arial,sans-serif;font-size:16.5px}
.w{max-width:1240px;margin:auto;padding:0 clamp(20px,5vw,64px);display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(40px,6vw,96px)}
header{position:sticky;top:0;height:100vh;padding:72px 0 40px;display:flex;flex-direction:column}h1,h2,h3,.cargo{font-family:Sora,Arial,sans-serif;color:#f6f3ff}
h1{font-size:clamp(36px,4vw,50px);letter-spacing:-.03em}.cargo{font-size:20px;font-weight:600;margin-top:12px}.foco{color:#b9a5ff;margin-top:4px}.resumo{margin-top:24px;max-width:48ch}
nav{display:flex;flex-direction:column;margin-top:28px}nav a{min-height:40px;display:flex;align-items:center;text-decoration:none;font-weight:500}nav a:hover{color:#fff}
.acoes{gap:10px;margin-top:auto;padding-top:24px}.acoes a{padding:0 16px;border-radius:99px;background:#2a2637;color:#f6f3ff;text-decoration:none;font-weight:500;font-size:15px}.acoes .pri{background:#b9a5ff;color:#17151f}.contato{gap:0 20px;margin-top:8px;font-size:15px}.contato a{text-underline-offset:4px}
main{padding:72px 0}section+section{margin-top:72px}h2{font-size:24px;margin-bottom:20px}article{padding:22px 24px;border-radius:14px;background:#201d2b}article+article{margin-top:14px}.data{color:#958ea8;font-size:14.5px}h3{font-size:18px;margin-top:4px}h3 span{color:#b9a5ff;display:block;font-size:16px;margin-top:3px}.sub{color:#958ea8;font-size:15px;margin-top:4px}ul{margin-top:14px}li{margin-bottom:7px}li::marker{color:#b9a5ff}
.grupos{display:grid;gap:20px}h4{color:#f6f3ff;font-weight:600;margin-bottom:8px}.tags{gap:8px}.tags span{background:#2a2637;color:#d9d0ff;border-radius:99px;padding:4px 13px;font-size:14.5px}.idiomas{margin-top:20px}.idiomas b{color:#f6f3ff}
@media(max-width:900px){.w{grid-template-columns:1fr;gap:0}header{position:static;height:auto;padding:48px 0 0}nav{display:none}main{padding:56px 0}}
@media(max-height:760px) and (min-width:901px){header{padding-top:36px}nav{display:none}}`, `<div class="w"><header>${p.nome}${p.resumo}${p.menu}${p.acoes}${p.contato}</header><main>${p.exp}${p.proj}${p.skills}${p.edu}</main></div>`); };
