// Tema claro/escuro: segue o aparelho e guarda a escolha feita no botão.
import { esc } from './comum.mjs';
export const temaInicio = `<script>{let t;try{t=localStorage.getItem('tema')}catch{}document.documentElement.dataset.tema=t==='claro'||t==='escuro'?t:matchMedia('(prefers-color-scheme:dark)').matches?'escuro':'claro'}</script>`;
export const temaBotao = (l) => `<button id="tema" type="button" data-claro="${esc(l.tema.claro)}" data-escuro="${esc(l.tema.escuro)}">${esc(l.tema.escuro)}</button>`;
export const temaFim = `<script>{const h=document.documentElement,b=document.getElementById('tema'),v=()=>{b.textContent=h.dataset.tema==='escuro'?b.dataset.claro:b.dataset.escuro},por=t=>{h.dataset.tema=t;v();dispatchEvent(new Event('tema'))};v();
b.onclick=()=>{const t=h.dataset.tema==='escuro'?'claro':'escuro';por(t);try{localStorage.setItem('tema',t)}catch{}};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',e=>{let t;try{t=localStorage.getItem('tema')}catch{}if(!t)por(e.matches?'escuro':'claro')})}</script>`;
