"use strict";
// Favoritos
const savedFavorites = M.get("favorites", []);
M.favorites = Array.isArray(savedFavorites) ? [...new Set(savedFavorites.map(Number))].filter(M.product) : [];
M.renderFavorites = () => {
    M.$("#favCount").textContent = M.favorites.length;
    const grid = M.$("#favoritesProducts");
    if(!grid)return;
    const search = M.normalize(M.$("#favSearch").value);
    const mode = M.$("#favSort").value;
    const all = M.favorites.map(M.product).filter(Boolean);
    const list = M.sort(all.filter(p=>M.normalize([p.pt,p.en,...p.desc].join(" ")).includes(search)),mode);
    if(mode==="recent")list.reverse();
    M.$("#favoritesEmpty").hidden = all.length>0;
    M.$("#favoritesContent").hidden = !all.length;
    grid.innerHTML = list.length ? list.map(M.card).join("") : '<p class="empty" style="grid-column:1/-1">'+M.tr("Nenhum favorito encontrado.","No favorites found.")+'</p>';
    M.$("#favTotal").textContent=M.price(all.reduce((s,p)=>s+p.price,0));
    M.$("#recommendations").innerHTML=products.filter(p=>p.featured&&!M.favorites.includes(p.id)).slice(0,4).map(M.card).join("");
};
function saveFavorites() {
    M.set("favorites",M.favorites);
    M.renderFeatured(); M.renderMenu(); M.renderFavorites(); M.renderDetail();
}
document.addEventListener("click",e=>{
    const btn=e.target.closest("[data-fav]");
    if(!btn)return;
    const id=Number(btn.dataset.fav);
    if(!M.product(id))return;
    const active=M.favorites.includes(id);
    M.favorites=active?M.favorites.filter(x=>x!==id):[...M.favorites,id];
    saveFavorites();
    const next=M.$$("[data-fav='"+id+"']").find(b=>b.getClientRects().length);
    next?.focus();
    M.toast(active?M.tr("Removido dos favoritos.","Removed from favorites."):M.tr("Salvo nos favoritos.","Saved to favorites."));
});
M.$("#favSearch")?.addEventListener("input",M.renderFavorites);
M.$("#favSort")?.addEventListener("change",M.renderFavorites);
M.$("#clearFavorites")?.addEventListener("click",()=>{
    if(confirm(M.tr("Limpar todos os favoritos?","Clear all favorites?"))){M.favorites=[];saveFavorites();}
});
M.$("#addAll")?.addEventListener("click",()=>{M.favorites.forEach(id=>M.add(id,false));M.openCart();});
document.addEventListener("DOMContentLoaded",M.renderFavorites);
document.addEventListener("maison:language",M.renderFavorites);
