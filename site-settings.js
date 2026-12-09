try{
  const settings=JSON.parse(localStorage.getItem('marea-site-settings')||'{}');
  const cssImage=source=>`url("${String(source).replace(/["\\]/g,'\\$&')}")`;
  const heroImage=document.querySelector('.hero-image');
  const categoryList=document.querySelector('.category-list');
  if(settings.heroImage&&heroImage)heroImage.style.setProperty('--hero-image',cssImage(settings.heroImage));
  if(settings.categoryImage&&categoryList)categoryList.style.setProperty('--category-bg-image',cssImage(settings.categoryImage));
  if(settings.heroPrefix!==undefined){const node=document.querySelector('#hero-slogan-prefix');if(node)node.textContent=settings.heroPrefix}
  if(settings.heroHighlight!==undefined){const node=document.querySelector('#hero-slogan-highlight');if(node)node.textContent=settings.heroHighlight}
  if(settings.heroSuffix!==undefined){const node=document.querySelector('#hero-slogan-suffix');if(node)node.textContent=settings.heroSuffix}
}catch(error){console.warn('No se pudieron cargar los ajustes de Marea Azul.',error)}
