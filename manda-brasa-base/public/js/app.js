const $ = (id) => document.getElementById(id);
const categories = {burgers:'Hambúrgueres',combos:'Combos',sides:'Acompanhamentos',drinks:'Bebidas',desserts:'Sobremesas'};
const money = (value) => '$ ' + value.toFixed(2);
const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let products = [];
let loading = false;
let failed = false;
let cart = {};
try { cart = JSON.parse(localStorage.getItem('manda-brasa-cart') || '{}') || {}; } catch { cart = {}; }
function saveCart(){ try { localStorage.setItem('manda-brasa-cart',JSON.stringify(cart)); } catch {} }
function renderProducts(){
  if (loading || failed) return;
  const term = normalize($('search').value.trim());
  const filtered = products.filter(p => normalize(p.name + ' ' + p.description + ' ' + categories[p.category]).includes(term));
  $('status').textContent = filtered.length ? `${filtered.length} produto(s) no cardápio` : 'Nenhum produto encontrado.';
  $('products').replaceChildren();
  for(const p of filtered){
    const card = document.createElement('article'); card.className = 'product';
    const art = document.createElement('div'); art.className = 'product-art';
    const img = document.createElement('img'); img.src = p.image; img.alt = 'Ilustração de ' + p.name; img.loading='lazy';
    const tag = document.createElement('span'); tag.className='product-tag'; tag.textContent=categories[p.category]; art.append(img,tag);
    const body = document.createElement('div'); body.className='product-body';
    const title=document.createElement('h3'); title.textContent=p.name;
    const desc=document.createElement('p'); desc.textContent=p.description;
    const bottom=document.createElement('div'); bottom.className='product-bottom';
    const price=document.createElement('strong'); price.className='price'; price.textContent=money(p.price);
    const add=document.createElement('button'); add.className='add'; add.type='button'; add.textContent='+ Adicionar'; add.setAttribute('aria-label','Adicionar '+p.name); add.addEventListener('click',()=>changeCart(p.id,1));
    bottom.append(price,add); body.append(title,desc,bottom); card.append(art,body); $('products').append(card);
  }
}
function changeCart(id,delta){
  const next = (Number(cart[id]) || 0) + delta;
  if(next<=0) delete cart[id]; else cart[id]=next;
  saveCart(); $('order-result').textContent=''; renderCart();
}
function renderCart(){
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
    for(const delta of [-1,1]){ const b=document.createElement('button'); b.type='button'; b.textContent=delta<0?'−':'+'; b.setAttribute('aria-label',(delta<0?'Remover uma unidade de ':'Adicionar uma unidade de ')+p.name); b.addEventListener('click',()=>changeCart(p.id,delta)); if(delta===1) qty.append(document.createTextNode(String(q))); qty.append(b); }
    row.append(info,qty); $('cart-items').append(row);
  }
}
$('search').addEventListener('input',renderProducts);
$('open-cart').addEventListener('click',()=>$('cart-dialog').showModal());
$('close-cart').addEventListener('click',()=>$('cart-dialog').close());
$('checkout').addEventListener('click',()=>{ $('order-result').textContent='Pedido simulado! Nenhuma compra foi realizada.'; });
async function loadMenu(){
  loading=true; failed=false; $('products').replaceChildren(); $('status').textContent='Carregando cardápio…';
  try {
    const response = await fetch('/api/cardapio');
    if(!response.ok) throw new Error('Falha HTTP ' + response.status);
    const data = await response.json();
    if(!Array.isArray(data)) throw new Error('Resposta inválida');
    products=data; loading=false; renderProducts(); renderCart();
  } catch(error){
    loading=false; failed=true; $('status').textContent='Não foi possível carregar o cardápio. ';
    const retry=document.createElement('button'); retry.type='button'; retry.textContent='Tentar novamente'; retry.addEventListener('click',loadMenu); $('status').append(retry);
    console.error(error);
  }
}
renderCart(); loadMenu();
