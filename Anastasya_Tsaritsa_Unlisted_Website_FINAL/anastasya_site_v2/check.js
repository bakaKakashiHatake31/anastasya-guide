
const menu=document.getElementById('menuBtn'),links=document.getElementById('navlinks');
menu.addEventListener('click',()=>links.classList.toggle('show'));
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('show')));
const previewImages=[...document.querySelectorAll('.preview-image, .artifact-card img, .weapon-feature img, .team-card img')];
const lightbox=document.getElementById('imageLightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxCaption=document.getElementById('lightboxCaption');
let activeImageIndex=0;
function showPreview(index){
 activeImageIndex=(index+previewImages.length)%previewImages.length;
 const img=previewImages[activeImageIndex];
 lightboxImage.src=img.src; lightboxImage.alt=img.alt;
 lightboxCaption.textContent=img.alt||'Artwork preview';
 lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
 document.body.classList.add('lightbox-open');
}
function closePreview(){
 lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true');
 lightboxImage.src=''; document.body.classList.remove('lightbox-open');
}
previewImages.forEach((img,index)=>{
 img.classList.add('preview-image');
 img.setAttribute('tabindex','0');
 img.setAttribute('role','button');
 img.setAttribute('aria-label','Preview: '+(img.alt||'image'));
 img.addEventListener('click',()=>showPreview(index));
 img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPreview(index);}});
});
document.getElementById('lightboxClose').addEventListener('click',closePreview);
document.getElementById('lightboxPrev').addEventListener('click',()=>showPreview(activeImageIndex-1));
document.getElementById('lightboxNext').addEventListener('click',()=>showPreview(activeImageIndex+1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closePreview();});
document.addEventListener('keydown',e=>{
 if(!lightbox.classList.contains('open'))return;
 if(e.key==='Escape')closePreview();
 if(e.key==='ArrowLeft')showPreview(activeImageIndex-1);
 if(e.key==='ArrowRight')showPreview(activeImageIndex+1);
});
