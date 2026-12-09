const fallbackProduct={name:'Producto Marea Azul',category:'Cuidado personal',subcategory:'',price:0,image:'photo-1608248543803-ba4f8c70ae0b'};
let product=fallbackProduct;
try{product=JSON.parse(sessionStorage.getItem('marea-selected-product'))||fallbackProduct;}catch{}
const productName=document.querySelector('#product-name');
const productPhoto=document.querySelector('#product-photo');
productName.textContent=product.name;
document.title=`${product.name} — Marea Azul`;
document.querySelector('#product-category').textContent=[product.category,product.subcategory].filter(Boolean).join(' · ');
document.querySelector('#product-usd').textContent=`$${Number(product.price).toFixed(2)} USD`;
const rate=Number(localStorage.getItem('marea-rate'))||320;
document.querySelector('#product-cup').textContent=`${new Intl.NumberFormat('es-CU').format(Math.round(Number(product.price)*rate))} CUP`;
document.querySelector('#product-description').textContent=product.description||`${product.name} es parte de nuestra selección de cuidado personal, escogida para acompañarte en tus rituales y momentos de bienestar. Escríbenos para conocer más sobre sus características y disponibilidad.`;
productPhoto.src=product.image?(/^(https?:|data:)/i.test(product.image)?product.image:`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=1200&q=85`):`https://images.unsplash.com/${fallbackProduct.image}?auto=format&fit=crop&w=1200&q=85`;
productPhoto.alt=product.name;
const back=document.querySelector('.product-back');
back.href=product.origin==='ofertas'?'ofertas.html':product.category?`categoria.html?categoria=${encodeURIComponent(product.category)}`:'productos.html';
if(product.category==='Clothing'){
  const picker=document.querySelector('#size-picker');
  const options=document.querySelector('#size-options');
  const sizes=product.sizes||['S','M','L','XL'];
  picker.hidden=false;
  options.innerHTML=sizes.map((size,index)=>`<button type="button" class="size-option${index===0?' selected':''}" data-size="${size}">${size}</button>`).join('');
  options.addEventListener('click',event=>{const button=event.target.closest('.size-option');if(!button)return;options.querySelectorAll('.size-option').forEach(item=>item.classList.toggle('selected',item===button));});
}
const whatsAppMessage=`Hola, quisiera saber más sobre ${product.name}${product.category==='Clothing'?' (talla '+(product.sizes?.[0]||'')+')':''}.`;
document.querySelector('#whatsapp-link').href=`https://wa.me/?text=${encodeURIComponent(whatsAppMessage)}`;
if(product.category==='Clothing'){
  document.querySelector('#size-options').addEventListener('click',event=>{const button=event.target.closest('.size-option');if(!button)return;const message=`Hola, quisiera saber más sobre ${product.name} en talla ${button.dataset.size}.`;document.querySelector('#whatsapp-link').href=`https://wa.me/?text=${encodeURIComponent(message)}`;});
}
