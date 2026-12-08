import {$,money} from './utils.js';
let cart = {};
try { cart = JSON.parse(localStorage.getItem('manda-brasa-cart') || '{}') || {}; } catch { cart = {}; }
function saveCart(){ try { localStorage.setItem('manda-brasa-cart',JSON.stringify(cart)); } catch {} }
export function changeCart(id,delta,products){
  const next = (Number(cart[id]) || 0) + delta;
  if(next<=0) delete cart[id]; else cart[id]=next;
  saveCart(); $('order-result').textContent=''; renderCart(products);
}
export function renderCart(products){
  const entries=products.map(p=>({p,q:Number(cart[p.id])||0})).filter(x=>Number.isInteger(x.q)&&x.q>0);
  $('cart-count').textContent=entries.reduce((n,x)=>n+x.q,0);
  $('cart-total').textContent=money(entries.reduce((n,x)=>n+x.p.price*x.q,0));
  $('cart-items').replaceChildren(); $('checkout').disabled=!entries.length;
  if(!entries.length) $('cart-items').textContent='Sua sacola está vazia.';
  for(const {p,q} of entries){
    const row=document.createElement('div'); row.className='cart-row';
    const info=document.createElement('div'); info.textContent=p.name;
    const value=document.createElement('small'); value.textContent=money(p.price*q); info.append(value);
    const qty=document.createElement('div'); qty.className='qty';
    for(const delta of [-1,1]){ const b=document.createElement('button'); b.type='button'; b.textContent=delta<0?'−':'+'; b.setAttribute('aria-label',(delta<0?'Remover uma unidade de ':'Adicionar uma unidade de ')+p.name); b.addEventListener('click',()=>changeCart(p.id,delta,products)); if(delta===1) qty.append(document.createTextNode(String(q))); qty.append(b); }
    row.append(info,qty); $('cart-items').append(row);
  }
}
