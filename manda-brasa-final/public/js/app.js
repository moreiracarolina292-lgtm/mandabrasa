import {$} from './utils.js';
import {fetchMenu} from './api.js';
import {renderProducts as drawProducts, renderFilters as drawFilters} from './catalog.js';
import {changeCart,renderCart} from './cart.js';
let products=[];
let activeCategory='all';
let loading=false;
let failed=false;
function renderProducts(){ if(!loading&&!failed) drawProducts(products,activeCategory,(id,delta)=>changeCart(id,delta,products)); }
function renderFilters(){ drawFilters(activeCategory,key=>{activeCategory=key;renderFilters();renderProducts();}); }
$('search').addEventListener('input',renderProducts);
$('open-cart').addEventListener('click',()=>$('cart-dialog').showModal());
$('close-cart').addEventListener('click',()=>$('cart-dialog').close());
$('checkout').addEventListener('click',()=>{ $('order-result').textContent='Pedido simulado! Nenhuma compra foi realizada.'; });
async function loadMenu(){
  loading=true; failed=false; $('products').replaceChildren(); $('status').textContent='Carregando cardápio…';
  try {
    const data=await fetchMenu();
    products=data; loading=false; renderProducts(); renderCart(products);
  } catch(error){
    loading=false; failed=true; $('status').textContent='Não foi possível carregar o cardápio. ';
    const retry=document.createElement('button'); retry.type='button'; retry.textContent='Tentar novamente'; retry.addEventListener('click',loadMenu); $('status').append(retry);
    console.error(error);
  }
}
renderFilters(); renderCart(products); loadMenu();
