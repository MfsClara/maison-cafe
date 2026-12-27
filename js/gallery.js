"use strict";
// Galeria
const tiles=M.$$("[data-gallery]");
let selectedGallery="all",galleryPosition=0;
const galleryDialog=M.$("#galleryDialog");
function galleryVisible(){return tiles.filter(tile=>!tile.hidden);}
function renderGallery(){
    if(!tiles.length)return;
    tiles.forEach(tile=>tile.hidden=selectedGallery!=="all"&&tile.dataset.gallery!==selectedGallery);
    M.$$("[data-gallery-filter]").forEach(b=>{
        const active=b.dataset.galleryFilter===selectedGallery;
        b.classList.toggle("active",active);b.setAttribute("aria-pressed",active);
    });
    M.$("#galleryCount").textContent=galleryVisible().length+M.tr(" fotografias"," photographs");
}
function showGallery(index){
    const visible=galleryVisible();
    if(!visible.length)return;
    galleryPosition=(index+visible.length)%visible.length;
    const tile=visible[galleryPosition];
    const image=tile.querySelector(".photo").cloneNode(true);
    M.$("#galleryImage").replaceChildren(image);
    M.$("#galleryCaption").textContent=(M.lang==="en"?tile.dataset.enCaption:tile.dataset.caption)+" · "+(galleryPosition+1)+"/"+visible.length;
    if(!galleryDialog.open)galleryDialog.showModal();
}
M.$$("[data-gallery-filter]").forEach(b=>b.addEventListener("click",()=>{selectedGallery=b.dataset.galleryFilter;renderGallery();}));
tiles.forEach(tile=>tile.addEventListener("click",()=>showGallery(galleryVisible().indexOf(tile))));
M.$("#prevImage")?.addEventListener("click",()=>showGallery(galleryPosition-1));
M.$("#nextImage")?.addEventListener("click",()=>showGallery(galleryPosition+1));
galleryDialog?.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft")showGallery(galleryPosition-1);
    if(e.key==="ArrowRight")showGallery(galleryPosition+1);
});
document.addEventListener("maison:language",()=>{renderGallery();if(galleryDialog?.open)showGallery(galleryPosition);});
renderGallery();
