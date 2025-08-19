/* KIDS PRO UPGRADE */
import { $, on } from './utils.js';
function openShop(){ $('#shopPanel')?.classList.remove('hidden'); $('#shopOverlay')?.classList.remove('hidden'); $('#btnShop')?.setAttribute('aria-expanded','true'); }
function closeShop(){ $('#shopPanel')?.classList.add('hidden'); $('#shopOverlay')?.classList.add('hidden'); $('#btnShop')?.setAttribute('aria-expanded','false'); }
document.addEventListener('DOMContentLoaded', ()=>{
  on($('#btnShop'),'click', (e)=>{ e.preventDefault(); openShop(); });
  on($('#btnShopClose'),'click', ()=> closeShop());
  on($('#shopOverlay'),'click', ()=> closeShop());
});
