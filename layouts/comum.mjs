// Textos fixos e funções usadas por todos os layouts.
export const textos = {
  pt: { html: 'pt-BR', exp: 'Experiência', proj: 'Projeto', skills: 'Competências', edu: 'Formação', lang: 'Idiomas', resumo: 'Resumo', atual: 'atual', linha: 'Trajetória', pdf: 'Baixar PDF', docx: 'Baixar Word', outro: 'English', contato: 'Contato' },
  en: { html: 'en', exp: 'Experience', proj: 'Project', skills: 'Skills', edu: 'Education', lang: 'Languages', resumo: 'Summary', atual: 'present', linha: 'Career timeline', pdf: 'Download PDF', docx: 'Download Word', outro: 'Português', contato: 'Contact' },
};
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const lista = (itens = []) => `<ul>${itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
export function data(valor, idioma) {
  if (!valor) return textos[idioma].atual;
  const [ano, mes] = valor.split('-');
  if (!mes) return ano;
  const nome = new Date(Date.UTC(+ano, +mes - 1, 1)).toLocaleDateString(textos[idioma].html, { month: 'short', timeZone: 'UTC' });
  return `${nome.replace('.', '')} ${ano}`;
}
export const periodo = (x, idioma) => `${data(x.startDate, idioma)} – ${data(x.endDate, idioma)}`;
