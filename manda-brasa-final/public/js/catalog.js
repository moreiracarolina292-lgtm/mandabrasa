import {$,categories,money,normalize} from './utils.js';
export function renderProducts(products, activeCategory, onAdd){
  const term = normalize($('search').value.trim());
  const filtered = products.filter(p => (activeCategory === 'all' || p.category === activeCategory) && normalize(p.name + ' ' + p.description + ' ' + categories[p.category]).includes(term));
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
    const add=document.createElement('button'); add.className='add'; add.type='button'; add.textContent='+ Adicionar'; add.setAttribute('aria-label','Adicionar '+p.name); add.addEventListener('click',()=>onAdd(p.id,1));
    bottom.append(price,add); body.append(title,desc,bottom); card.append(art,body); $('products').append(card);
  }
}
export function renderFilters(activeCategory,onSelect){
  $('filters').replaceChildren();
  for(const [key,label] of Object.entries({all:'Todos',...categories})){
    const button=document.createElement('button'); button.type='button'; button.className='filter'; button.textContent=label; button.setAttribute('aria-pressed',String(activeCategory===key));
    button.addEventListener('click',()=>{ onSelect(key); }); $('filters').append(button);
  }
}
