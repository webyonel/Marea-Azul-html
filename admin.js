const PRODUCT_KEY='marea-admin-products';
const OFFER_KEY='marea-admin-offers';
const SETTINGS_KEY='marea-site-settings';
const categories=['Skincare','Bodycare','Haircare','Makeup','VS PINK',"Victoria's Secret",'Bath & Body Works','Clothing','Bags & Shoes','Accessories','Home','Change'];
const demoProducts=[
  {id:'sample-skin-cream',name:'Crema hidratante',category:'Skincare',subcategory:'Hidratación',price:20,description:'Hidratación ligera para acompañar tu ritual diario de cuidado facial.',image:'https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?auto=format&fit=crop&w=700&q=80'},
  {id:'sample-hair-shampoo',name:'Shampoo hidratante',category:'Haircare',subcategory:'Shampoo',price:16,description:'Limpieza suave e hidratación para que tu cabello se sienta fresco y cuidado.',image:'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80'},
  {id:'sample-body-exfoliant',name:'Exfoliante de azúcar',category:'Bodycare',subcategory:'Exfoliantes corporales',price:13,description:'Exfoliación corporal para dejar la piel suave y renovada.',image:'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=80'},
  {id:'sample-bath-gel',name:'Gel de baño suave',category:'Bath & Body Works',subcategory:'Geles de baño',price:12,description:'Un gel delicado para convertir tu baño diario en un pequeño ritual de bienestar.',image:'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80'},
  {id:'sample-clothing',name:'Conjunto esencial',category:'Clothing',subcategory:'Conjuntos',price:29,description:'Un conjunto cómodo y femenino para sentirte bien todos los días.',image:'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?auto=format&fit=crop&w=700&q=80',sizes:['S','M','L','XL']}
];
const demoOffers=[{productId:'sample-skin-cream',salePrice:16},{productId:'sample-hair-shampoo',salePrice:13},{productId:'sample-body-exfoliant',salePrice:10},{productId:'sample-bath-gel',salePrice:9}];
function readJSON(key,fallback){try{const value=localStorage.getItem(key);return value===null?fallback:JSON.parse(value)}catch{return fallback}}
let products=readJSON(PRODUCT_KEY,demoProducts);
let offers=readJSON(OFFER_KEY,demoOffers);
let settings=readJSON(SETTINGS_KEY,{});
if(localStorage.getItem(PRODUCT_KEY)===null)localStorage.setItem(PRODUCT_KEY,JSON.stringify(products));
if(localStorage.getItem(OFFER_KEY)===null)localStorage.setItem(OFFER_KEY,JSON.stringify(offers));
if(localStorage.getItem(SETTINGS_KEY)===null)localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));
const $=(selector,root=document)=>root.querySelector(selector);
const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function persist(){localStorage.setItem(PRODUCT_KEY,JSON.stringify(products));localStorage.setItem(OFFER_KEY,JSON.stringify(offers));}
function notify(message){const toast=$('#admin-toast');toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400)}
function imageURL(image){return image||''}
function renderGroups(){
  $('#product-groups').innerHTML=categories.map(category=>{
    const items=products.filter(product=>product.category===category);
    return `<section class="product-group"><button class="product-group-toggle" type="button" aria-expanded="false"><span class="product-group-title">${esc(category)}</span><span class="product-group-count">${items.length} ${items.length===1?'producto':'productos'}</span><span class="product-group-caret" aria-hidden="true"></span></button><button class="product-group-add" type="button" data-add-category="${esc(category)}" aria-label="Agregar producto a ${esc(category)}" title="Agregar producto a ${esc(category)}">＋</button><div class="product-group-content" inert><div class="product-group-inner">${items.length?items.map(product=>`<article class="admin-product-row"><img src="${esc(imageURL(product.image))}" alt="" onerror="this.style.visibility='hidden'"><div><strong>${esc(product.name)}</strong><small>${esc(product.subcategory||'Sin subcategoría')} · $${Number(product.price).toFixed(2)} USD</small></div><div class="row-actions"><button type="button" data-edit-product="${esc(product.id)}">Editar</button><button type="button" class="delete-action" data-delete-product="${esc(product.id)}">Eliminar</button></div></article>`).join(''):'<p class="admin-empty">Aún no hay productos en esta categoría.</p>'}</div></div></section>`;
  }).join('');
}
function renderProductCategories(selected=''){ $('#product-form select[name="category"]').innerHTML=categories.map(category=>`<option value="${esc(category)}" ${category===selected?'selected':''}>${esc(category)}</option>`).join(''); }
function renderOfferChoices(selected=''){
  $('#offer-product').innerHTML='<option value="">Selecciona un producto</option>'+products.map(product=>`<option value="${esc(product.id)}" ${product.id===selected?'selected':''}>${esc(product.name)} · ${esc(product.category)} · $${Number(product.price).toFixed(2)}</option>`).join('');
  updateDiscountPreview();
}
function renderOffers(){
  const active=offers.map(offer=>({...offer,product:products.find(product=>product.id===offer.productId)})).filter(offer=>offer.product);
  $('#admin-offers-list').innerHTML=active.length?active.map(offer=>{const percent=Math.round((1-Number(offer.salePrice)/Number(offer.product.price))*100);return `<article class="admin-offer-row"><img src="${esc(offer.product.image||'')}" alt="" onerror="this.style.visibility='hidden'"><div><strong>${esc(offer.product.name)}</strong><small>${esc(offer.product.category)} · $${Number(offer.product.price).toFixed(2)} → $${Number(offer.salePrice).toFixed(2)} USD · −${percent}%</small></div><span class="admin-sale-percent">−${percent}%</span><button type="button" class="delete-action" data-delete-offer="${esc(offer.productId)}">Quitar</button></article>`}).join(''):'<p class="admin-empty">Todavía no hay ofertas publicadas.</p>';
}
function updateDiscountPreview(){
  const product=products.find(item=>item.id===$('#offer-product').value);
  const price=Number($('#sale-price').value);
  if(!product||!price){$('#discount-preview').textContent='El descuento aparecerá aquí';return}
  if(price>=Number(product.price)){$('#discount-preview').textContent='El precio de oferta debe ser menor al precio normal.';return}
  $('#discount-preview').textContent=`Descuento: ${Math.round((1-price/Number(product.price))*100)}%`;
}
function closeProductModal(){const modal=$('#product-modal');modal.hidden=true;document.body.classList.remove('modal-open')}
function resetProductForm(){const form=$('#product-form');form.reset();form.elements.id.value='';$('#product-form-title').textContent='Nuevo producto';renderProductCategories();closeProductModal()}
function openProductForm(product=null,selectedCategory=categories[0]){
  const form=$('#product-form');renderProductCategories(product?.category||selectedCategory);form.reset();form.elements.id.value=product?.id||'';
  form.elements.name.value=product?.name||'';form.elements.subcategory.value=product?.subcategory||'';form.elements.price.value=product?.price??'';form.elements.description.value=product?.description||'';
  if(product)form.elements.category.value=product.category;
  $('#product-form-title').textContent=product?'Editar producto':'Nuevo producto';
  $('#product-modal').hidden=false;document.body.classList.add('modal-open');form.elements.name.focus();
}
function optimizeImage(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{
      const image=new Image();image.onerror=()=>resolve(reader.result);image.onload=()=>{
        const scale=Math.min(1,1400/Math.max(image.width,image.height));const canvas=document.createElement('canvas');canvas.width=Math.round(image.width*scale);canvas.height=Math.round(image.height*scale);
        canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.78));
      };image.src=reader.result;
    };reader.readAsDataURL(file);
  });
}
function setTab(panelID){
  document.querySelectorAll('.admin-nav-item').forEach(button=>button.classList.toggle('active',button.dataset.panel===panelID));
  document.querySelectorAll('.admin-panel-section').forEach(panel=>panel.classList.toggle('active',panel.id===panelID));
  $('#panel-heading').textContent=panelID==='products-panel'?'Productos':panelID==='offers-panel'?'Ofertas':'Apariencia';
}
function setImagePreview(elementID,source,fallback){$(elementID).src=source||fallback}
function refreshAppearance(){
  const form=$('#appearance-form');
  form.elements.heroPrefix.value=settings.heroPrefix??'El placer de';
  form.elements.heroHighlight.value=settings.heroHighlight??'elegirte';
  form.elements.heroSuffix.value=settings.heroSuffix??'todos los días.';
  form.elements.exchangeRate.value=Number(localStorage.getItem('marea-rate'))||320;
  setImagePreview('#hero-preview',settings.heroImage,'modelo.PNG');
  setImagePreview('#category-preview',settings.categoryImage,'img/categorias_fondo.avif');
}

$('#login-form').addEventListener('submit',event=>{event.preventDefault();$('#login-screen').hidden=true;$('#admin-app').hidden=false;$('#admin-app').style.display='grid';renderGroups();renderOfferChoices();renderOffers();refreshAppearance()});
$('#logout-button').addEventListener('click',()=>{ $('#admin-app').hidden=true;$('#admin-app').style.display='';$('#login-screen').hidden=false;$('#login-form').reset() });
document.querySelectorAll('.admin-nav-item').forEach(button=>button.addEventListener('click',()=>setTab(button.dataset.panel)));
$('#new-product-button').addEventListener('click',()=>openProductForm());
$('#cancel-product').addEventListener('click',resetProductForm);
$('#product-modal').addEventListener('click',event=>{if(event.target.id==='product-modal')resetProductForm()});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!$('#product-modal').hidden)resetProductForm()});
$('#product-groups').addEventListener('click',event=>{
  const add=event.target.closest('[data-add-category]');
  if(add){openProductForm(null,add.dataset.addCategory);return}
  const toggle=event.target.closest('.product-group-toggle');
  if(toggle){
    const group=toggle.closest('.product-group');const content=group.querySelector('.product-group-content');const open=group.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded',String(open));content.inert=!open;return;
  }
  const edit=event.target.closest('[data-edit-product]');const remove=event.target.closest('[data-delete-product]');
  if(edit){openProductForm(products.find(product=>product.id===edit.dataset.editProduct));return}
  if(remove){const id=remove.dataset.deleteProduct;products=products.filter(product=>product.id!==id);offers=offers.filter(offer=>offer.productId!==id);persist();renderGroups();renderOfferChoices();renderOffers();notify('Producto eliminado.')}
});
$('#product-form').addEventListener('submit',async event=>{
  event.preventDefault();const form=event.currentTarget;const data=new FormData(form);const id=data.get('id');const existing=products.find(product=>product.id===id);const file=form.elements.image.files[0];
  try{
    const image=file?await optimizeImage(file):existing?.image||'';
    const product={id:id||`product-${Date.now()}`,name:String(data.get('name')).trim(),category:data.get('category'),subcategory:String(data.get('subcategory')).trim(),price:Number(data.get('price')),description:String(data.get('description')).trim(),image,sizes:String(data.get('sizes')).split(',').map(size=>size.trim()).filter(Boolean)};
    if(existing)products=products.map(item=>item.id===id?product:item);else products.unshift(product);
    offers=offers.filter(offer=>offer.productId!==product.id||Number(offer.salePrice)<product.price);
    persist();renderGroups();renderOfferChoices(product.id);renderOffers();resetProductForm();notify(existing?'Producto actualizado.':'Producto creado.');
  }catch{notify('No se pudo procesar la imagen.')}
});
$('#offer-product').addEventListener('change',updateDiscountPreview);$('#sale-price').addEventListener('input',updateDiscountPreview);
$('#offer-form').addEventListener('submit',event=>{
  event.preventDefault();const product=products.find(item=>item.id===$('#offer-product').value);const salePrice=Number($('#sale-price').value);
  if(!product||salePrice<=0||salePrice>=Number(product.price)){notify('El precio rebajado debe ser menor al precio normal.');return}
  offers=offers.filter(offer=>offer.productId!==product.id);offers.unshift({productId:product.id,salePrice});persist();renderOffers();event.currentTarget.reset();updateDiscountPreview();notify('Oferta publicada.');
});
$('#admin-offers-list').addEventListener('click',event=>{const button=event.target.closest('[data-delete-offer]');if(!button)return;offers=offers.filter(offer=>offer.productId!==button.dataset.deleteOffer);persist();renderOffers();notify('Oferta eliminada.')});
$('#appearance-form').addEventListener('submit',async event=>{
  event.preventDefault();const form=event.currentTarget;
  try{
    settings={...settings,heroPrefix:form.elements.heroPrefix.value.trim(),heroHighlight:form.elements.heroHighlight.value.trim(),heroSuffix:form.elements.heroSuffix.value.trim()};
    const exchangeRate=Number(form.elements.exchangeRate.value);
    if(exchangeRate>0)localStorage.setItem('marea-rate',String(exchangeRate));
    if(form.elements.heroImage.files[0])settings.heroImage=await optimizeImage(form.elements.heroImage.files[0]);
    if(form.elements.categoryImage.files[0])settings.categoryImage=await optimizeImage(form.elements.categoryImage.files[0]);
    localStorage.setItem(SETTINGS_KEY,JSON.stringify(settings));refreshAppearance();form.reset();form.elements.heroPrefix.value=settings.heroPrefix;form.elements.heroHighlight.value=settings.heroHighlight;form.elements.heroSuffix.value=settings.heroSuffix;notify('Apariencia guardada.');
  }catch{notify('No se pudieron guardar las imágenes. Intenta con fotos más pequeñas.')}
});
