/* KIDS PRO UPGRADE */
import { $, on } from './utils.js';
import { getDuration } from './settings.js';

let score = 0, level = 1;
/* KIDS PRO UPGRADE: circle timer vars */
const circleFg = document.querySelector('.timer-ring__fg');
const timerLabel = document.getElementById('timerLabel');
let ROUND_SECONDS = 60;
let startTs = 0;
let rafId = null;

/* KIDS PRO UPGRADE: circle timer helpers */
function setCircleProgress(remaining){
  const total = ROUND_SECONDS || 60;
  const pct = Math.max(0, Math.min(1, remaining / total));
  const CIRC = 339.292; // 2*pi*54
  const offset = CIRC * (1 - pct);
  /* color buckets */
  if(circleFg){ circleFg.classList.remove('ok','warn','crit'); if(pct<=.2) circleFg.classList.add('crit'); else if(pct<=.5) circleFg.classList.add('warn'); else circleFg.classList.add('ok'); }
  if (circleFg){ circleFg.style.strokeDashoffset = String(offset); }
  if (timerLabel){ timerLabel.textContent = String(Math.ceil(remaining)); }
}
function loop(now){
  const elapsed = (now - startTs)/1000;
  const rem = Math.max(0, ROUND_SECONDS - elapsed);
  setCircleProgress(rem);
  if (rem <= 0){ endRound(); return; }
  rafId = requestAnimationFrame(loop);
}

export function startRound(){
  ROUND_SECONDS = (typeof getDuration==='function' ? getDuration() : 60);
  score = 0;
  startTs = performance.now();
  try{ cancelAnimationFrame(rafId); }catch{}
  setCircleProgress(ROUND_SECONDS);
  rafId = requestAnimationFrame(loop);
}

function endRound(){
  try{ cancelAnimationFrame(rafId); }catch{}
  if (timerLabel) timerLabel.textContent = '0';
  // KIDS PRO UPGRADE: NO end popup / NO stats
}

document.addEventListener('DOMContentLoaded', ()=>{
  on($('#btnStart'),'click', (e)=>{ e.preventDefault(); startRound(); });
  on($('#playArea'),'click', ()=>{ score += 1; });
});
