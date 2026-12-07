const offers=[
  {name:'Crema hidratante',category:'Skincare',subcategory:'Hidratación',price:16,oldPrice:20,image:'photo-1600612253971-422e7f7faeb6',description:'Una crema de textura ligera para hidratar y acompañar tu rutina diaria de cuidado facial.'},
  {name:'Shampoo hidratante',category:'Haircare',subcategory:'Shampoo',price:13,oldPrice:16,image:'photo-1608248543803-ba4f8c70ae0b',description:'Limpieza suave e hidratación para que tu cabello se sienta fresco y cuidado.'},
  {name:'Gel de baño suave',category:'Bath & Body Works',subcategory:'Geles de baño',price:9,oldPrice:12,image:'photo-1608571423902-eed4a5ad8108',description:'Un gel delicado para convertir tu baño diario en un pequeño ritual de bienestar.'},
  {name:'Exfoliante de azúcar',category:'Bodycare',subcategory:'Exfoliantes corporales',price:10,oldPrice:13,image:'photo-1601049541289-9b1b7bbbfe19',description:'Exfoliación corporal para dejar la piel suave y renovada.'}
];
const categories=['Todos','Skincare','Bodycare','Haircare','Bath & Body Works'];
const filters=document.querySelector('#offer-filters');
const grid=document.querySelector('#offers-grid');
let activeCategory='Todos';
function renderFilters(){
  filters.innerHTML=categories.map(category=>`<button class="offer-filter${category===activeCategory?' active':''}" data-category="${category}">${category}</button>`).join('');
}
function renderOffers(){
  const visible=offers.filter(item=>activeCategory==='Todos'||item.category===activeCategory);
  document.querySelector('#offers-count').textContent=`${visible.length} ${visible.length===1?'producto en oferta':'productos en oferta'}`;
  grid.innerHTML=visible.map((item,index)=>{
    const discount=Math.round((1-item.price/item.oldPrice)*100);
    return `<a class="offer-product" href="producto.html" data-offer-index="${index}"><div class="offer-product-image"><span class="discount-badge">−${discount}%</span><img src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=85" alt="${item.name}" loading="lazy"></div><div class="offer-product-info"><p>${item.category}</p><h2>${item.name}</h2><div class="offer-prices"><strong>$${item.price.toFixed(2)} USD</strong><del>$${item.oldPrice.toFixed(2)} USD</del></div><small>${new Intl.NumberFormat('es-CU').format(Math.round(item.price*(Number(localStorage.getItem('marea-rate'))||320)))} CUP</small></div></a>`;
  }).join('')||'<p class="empty-products">No hay productos rebajados en esta categoría.</p>';
}
filters.addEventListener('click',event=>{
  const button=event.target.closest('[data-category]');
  if(!button)return;
  activeCategory=button.dataset.category;
  renderFilters();
  renderOffers();
});
grid.addEventListener('click',event=>{
  const card=event.target.closest('[data-offer-index]');
  if(!card)return;
  const item=offers.filter(product=>activeCategory==='Todos'||product.category===activeCategory)[Number(card.dataset.offerIndex)];
  if(!item)return;
  sessionStorage.setItem('marea-selected-product',JSON.stringify({...item,origin:'ofertas',regularPrice:item.oldPrice}));
});
renderFilters();
renderOffers();
