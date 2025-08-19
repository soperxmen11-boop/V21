/* KIDS PRO UPGRADE */
import { $, $$, on, session } from './utils.js';
const DEFAULTS = { duration: 60 };
let state = Object.assign({}, DEFAULTS, session.get('settings', {}));
function save(){ session.set('settings', state); }
export function getDuration(){ const n=Number(state.duration); return Number.isFinite(n)&&n>0?n:DEFAULTS.duration; }
export function setDuration(sec){ const n=Number(sec); if(!Number.isFinite(n)||n<=0) return; state.duration=n; save(); reflectUI(); }
function reflectUI(){
  const val = getDuration();
  const holder = $('#durationValue'); if (holder) holder.textContent = String(val);
  $$('.duration-option').forEach(b=>{
    const v = Number(b.dataset.duration);
    const active = v===val; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active));
  });
}
function bindUI(){
  const btn = $('#btnSettings'), panel=$('#settingsPanel'), overlay=$('#settingsOverlay');
  on(btn,'click', ()=>{ panel.classList.remove('hidden'); overlay.classList.remove('hidden'); btn.setAttribute('aria-expanded','true'); });
  on($('#settingsClose'),'click', ()=>{ panel.classList.add('hidden'); overlay.classList.add('hidden'); btn.setAttribute('aria-expanded','false'); });
  on(panel,'click', (e)=>{ const el=e.target.closest('[data-duration]'); if(!el)return; setDuration(Number(el.dataset.duration)); });
}
document.addEventListener('DOMContentLoaded', ()=>{ if(!state.duration) state.duration=DEFAULTS.duration; reflectUI(); bindUI(); });
