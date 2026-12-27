"use strict";
// Carrinho salvo
const rawCart = M.get("cart", []);
M.cart = Array.isArray(rawCart) ? rawCart.filter(p => p && M.product(p.id) && Number.isInteger(p.quantity) && p.quantity > 0 && p.quantity <= 99) : [];
const cartDialog = M.$("#cart");
const openButton = M.$("#openCart");
function saveCart() { M.set("cart", M.cart); M.renderCart(); }
M.add = (id, notify = true) => {
    const p = M.product(id);
    if (!p) return;
    const existing = M.cart.find(item => item.id === p.id);
    if (existing) existing.quantity = Math.min(99,existing.quantity + 1);
    else M.cart.push({id:p.id,quantity:1});
    saveCart();
    if (notify) M.toast(M.tr("Adicionado ao carrinho.","Added to cart."));
};
M.openCart = () => {
    if (cartDialog.open) return;
    cartDialog.showModal(); openButton.setAttribute("aria-expanded","true");
};
cartDialog.addEventListener("close", () => openButton.setAttribute("aria-expanded","false"));
openButton.addEventListener("click", M.openCart);
M.renderCart = () => {
    const count = M.cart.reduce((s,i)=>s+i.quantity,0);
    const total = M.cart.reduce((s,i)=>s+M.product(i.id).price*i.quantity,0);
    M.$("#cartCount").textContent = count;
    M.$("#cartTotal").textContent = M.price(total);
    M.$("#cartFoot").hidden = !count;
    M.$("#cartItems").innerHTML = count ? M.cart.map(({id,quantity}) => {
        const p=M.product(id);
        return '<article class="cart-item">'+M.photo(p)+'<div><h3>'+M.escape(M.name(p))+'</h3><p>'+M.price(p.price*quantity)+'</p><div class="quantity"><button data-minus="'+id+'" aria-label="'+M.tr("Diminuir quantidade","Decrease quantity")+'">−</button><span>'+quantity+'</span><button data-plus="'+id+'" aria-label="'+M.tr("Aumentar quantidade","Increase quantity")+'">+</button></div></div><button class="remove" data-remove="'+id+'" aria-label="'+M.tr("Remover produto","Remove product")+'">×</button></article>';
    }).join("") : '<div class="empty"><span>▱</span><h3>'+M.tr("Seu carrinho está vazio","Your cart is empty")+'</h3><p>'+M.tr("Descubra nossos sabores.","Discover our flavors.")+'</p><a class="button" href="cardapio.html">'+M.tr("Explorar cardápio","Explore menu")+'</a></div>';
};
// Eventos do carrinho
document.addEventListener("click",e=>{
    const add=e.target.closest("[data-add]");
    if(add) M.add(add.dataset.add);
    const combo=e.target.closest("[data-combo]");
    if(combo){combo.dataset.combo.split(",").forEach(id=>M.add(id,false));M.toast(M.tr("Combinação adicionada.","Pairing added."));}
    const change=e.target.closest("[data-minus],[data-plus],[data-remove]");
    if(change){
        const id=Number(change.dataset.minus||change.dataset.plus||change.dataset.remove);
        const item=M.cart.find(i=>i.id===id);
        if(!item)return;
        const oldAction=change.hasAttribute("data-minus")?"minus":change.hasAttribute("data-plus")?"plus":"remove";
        item.quantity=oldAction==="remove"?0:Math.min(99,item.quantity+(oldAction==="plus"?1:-1));
        M.cart=M.cart.filter(i=>i.quantity>0);saveCart();
        const next=M.$("[data-"+oldAction+"='"+id+"']",cartDialog);
        (next||M.$("[data-close='cart']")).focus();
    }
});
M.$("#clearCart").addEventListener("click",()=>{M.cart=[];saveCart();});
M.$("#checkout").addEventListener("click",()=>{
    if(!M.cart.length)return;
    cartDialog.close();M.cart=[];saveCart();
    M.message(M.tr("Pedido simulado!","Order simulated!"),M.tr("Nenhum pedido real foi enviado e nenhum pagamento foi realizado.","No real order was sent and no payment was processed."));
});
document.addEventListener("DOMContentLoaded",M.renderCart);
document.addEventListener("maison:language",M.renderCart);
