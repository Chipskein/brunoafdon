// node build.mjs          -> landing + PDF + DOCX, em pt e en
// node build.mjs --html   -> só a landing (rápido)
// node build.mjs --landing=nome -> usa layouts/nome.mjs na landing (padrão: humano)
// node build.mjs --layout=nome -> usa layouts/nome.mjs no PDF/DOCX (padrão: ats)
import { readFileSync, writeFileSync, mkdirSync, cpSync, mkdtempSync, existsSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = import.meta.dirname, dist = join(raiz, 'docs');
const args = process.argv.slice(2);
const nomeLayout = args.find((a) => a.startsWith('--layout='))?.split('=')[1] ?? 'ats';
const { default: impresso } = await import(`./layouts/${nomeLayout}.mjs`);
const nomeLanding = args.find((a) => a.startsWith('--landing='))?.split('=')[1] ?? 'humano';
const { default: landing } = await import(`./layouts/${nomeLanding}.mjs`);
const { default: ilha3d } = await import('./layouts/ilha3d.mjs');
const chrome = process.env.CHROME ?? 'google-chrome-stable';
const d = new Date(), hoje = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const arquivos = { pt: 'Bruno_Nascimento_Curriculo_PT', en: 'Bruno_Nascimento_Resume_EN' };

// ícone da aba: caminho relativo até docs/
const comIcone = (html, ate) => html.replace('<title>', `<link rel="icon" href="${ate}favicon.svg" type="image/svg+xml"><link rel="icon" href="${ate}icone.png" sizes="192x192"><link rel="apple-touch-icon" href="${ate}icone.png"><title>`);

mkdirSync(join(dist, 'en'), { recursive: true });
writeFileSync(join(dist, '.nojekyll'), '');
cpSync(join(raiz, 'assets'), dist, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'cv-'));
try {
  for (const [idioma, arquivo] of Object.entries(arquivos)) {
    const cv = JSON.parse(readFileSync(join(raiz, 'data', `${idioma}.json`), 'utf8'));
    writeFileSync(join(dist, idioma === 'pt' ? '' : idioma, 'index.html'), comIcone(landing(cv, idioma, { arquivo, hoje }), idioma === 'pt' ? '' : '../'));
    const pasta3d = join(dist, idioma === 'pt' ? '' : idioma, '3d');
    mkdirSync(pasta3d, { recursive: true });
    writeFileSync(join(pasta3d, 'index.html'), comIcone(ilha3d(cv, idioma, { arquivo, simples: '../index.html' }), idioma === 'pt' ? '../' : '../../'));
    if (args.includes('--html')) continue;
    const html = join(tmp, `${arquivo}.html`);
    writeFileSync(html, impresso(cv, idioma));
    execFileSync(chrome, ['--headless', '--disable-gpu', `--user-data-dir=${join(tmp, 'chrome')}`, '--no-pdf-header-footer', `--print-to-pdf=${join(dist, arquivo + '.pdf')}`, pathToFileURL(html).href], { stdio: 'pipe' });
    execFileSync('libreoffice', [`-env:UserInstallation=${pathToFileURL(join(tmp, 'lo')).href}`, '--headless', '--infilter=HTML (StarWriter)', '--convert-to', 'docx:MS Word 2007 XML', '--outdir', tmp, html], { stdio: 'pipe' });
    if (!existsSync(join(tmp, arquivo + '.docx'))) throw new Error(`DOCX não gerado: ${arquivo}`);
    writeFileSync(join(dist, arquivo + '.docx'), readFileSync(join(tmp, arquivo + '.docx')));
  }
  console.log('Pronto:', dist);
} finally { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
