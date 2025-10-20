
// Simple static e-commerce frontend (no backend).
const PRODUCTS = [
  { id:1, title:'Everyday Cotton T-Shirt', price:599, category:'Casual', img:'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=60' },
  { id:2, title:'Slim Fit Chinos', price:1499, category:'Formal', img:'https://images.unsplash.com/photo-1542293787938-c9e299b8800c?auto=format&fit=crop&w=800&q=60' },
  { id:3, title:'Athletic Hoodie', price:1299, category:'Sportswear', img:'https://images.unsplash.com/photo-1541534401786-6c087fecd65b?auto=format&fit=crop&w=800&q=60' },
  { id:4, title:'Classic Kurta', price:1999, category:'Ethnic', img:'https://images.unsplash.com/photo-1520975918051-2b6e0c7f1a8b?auto=format&fit=crop&w=800&q=60' },
];

let cart = [];

function $(sel){ return document.querySelector(sel); }
function $all(sel){ return Array.from(document.querySelectorAll(sel)); }

function formatINR(n){ return '₹' + n.toLocaleString('en-IN'); }

function renderProducts(list){
  const container = $('#products');
  container.innerHTML = '';
  list.forEach(p => {
    const card = document.createElement('div'); card.className = 'product';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h4>${p.title}</h4>
      <div class="meta">${p.category}</div>
      <div class="row">
        <div class="price">${formatINR(p.price)}</div>
        <button class="add-btn" data-id="${p.id}">Add</button>
      </div>
    `;
    container.appendChild(card);
  });
  $all('.add-btn').forEach(b => b.addEventListener('click', (e)=>{
    const id = Number(e.currentTarget.dataset.id);
    const prod = PRODUCTS.find(x=>x.id===id);
    addToCart(prod);
  }));
}

function addToCart(prod){
  const key = prod.id;
  const found = cart.find(x=>x.key===key);
  if(found) found.qty += 1;
  else cart.push({ key, product:prod, qty:1});
  saveCart();
  renderCart();
}

function saveCart(){ localStorage.setItem('colors_cart', JSON.stringify(cart)); updateCartCount(); }

function loadCart(){ const raw = localStorage.getItem('colors_cart'); if(raw) cart = JSON.parse(raw); else cart = []; updateCartCount(); }

function updateCartCount(){ $('#cartCount').textContent = cart.length; }

function renderCart(){
  const el = $('#cartItems');
  el.innerHTML = '';
  if(cart.length===0){ el.textContent = 'Cart is empty'; $('#subtotal').textContent = formatINR(0); $('#checkoutBtn').disabled = true; return; }
  cart.forEach(it=>{
    const row = document.createElement('div'); row.className = 'cart-row';
    row.innerHTML = `
      <img src="${it.product.img}" alt="" />
      <div style="flex:1">
        <div style="font-weight:700">${it.product.title}</div>
        <div style="color:var(--muted)">${formatINR(it.product.price)} x ${it.qty}</div>
      </div>
      <div class="qty-controls">
        <button class="dec" data-key="${it.key}">−</button>
        <button class="inc" data-key="${it.key}">+</button>
      </div>
    `;
    el.appendChild(row);
  });
  $all('.dec').forEach(b=>b.addEventListener('click', (e)=>{ changeQty(Number(e.currentTarget.dataset.key), -1); }));
  $all('.inc').forEach(b=>b.addEventListener('click', (e)=>{ changeQty(Number(e.currentTarget.dataset.key), +1); }));
  const subtotal = cart.reduce((s,it)=> s + it.product.price * it.qty, 0);
  $('#subtotal').textContent = formatINR(subtotal);
  $('#checkoutBtn').disabled = false;
  updateCartCount();
}

function changeQty(key, delta){
  const it = cart.find(x=>x.key===key);
  if(!it) return;
  it.qty += delta;
  if(it.qty <= 0) cart = cart.filter(x=>x.key !== key);
  saveCart(); renderCart();
}

function initFilters(){
  $all('.filter-btn').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      $all('.filter-btn').forEach(b=>b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const cat = e.currentTarget.dataset.cat;
      applyFilters(cat, $('#search').value);
    });
  });
  $('#search').addEventListener('input', (e)=>{ const cat = document.querySelector('.filter-btn.active').dataset.cat; applyFilters(cat, e.target.value); });
  $('#cartBtn').addEventListener('click', ()=>{ document.querySelector('aside').scrollIntoView({behavior:'smooth'}); });
  $('#checkoutBtn').addEventListener('click', ()=>{ alert('Checkout disabled in static demo. Configure payments later.'); });
}

function applyFilters(cat, q){
  q = (q||'').trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchC = cat === 'All' || p.category === cat;
    return matchQ && matchC;
  });
  renderProducts(filtered);
}

function init(){
  loadCart();
  renderProducts(PRODUCTS);
  renderCart();
  initFilters();
}

document.addEventListener('DOMContentLoaded', init);
