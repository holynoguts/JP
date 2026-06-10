const appCart = new Cart();
const itemsContainer = document.getElementById("cartItems");
const tableHeader = document.getElementById("tableHeader");
const checkoutBtn = document.getElementById("checkoutBtn");

function renderCart() {
    if (!itemsContainer) return;
    itemsContainer.innerHTML = "";
    
    if (appCart.items.length === 0) {
        if (tableHeader) tableHeader.style.display = "none";
        
        itemsContainer.innerHTML = `
            <div class="mac-empty-state">
                <i class="fa-regular fa-folder-open"></i>
                <p>Your shopping cart is empty.</p>
                <a href="index.html" class="mac-btn-primary" style="text-decoration:none; display:inline-block;">Browse Shop</a>
            </div>
        `;
        const totalEl = document.getElementById("cartTotal");
        if (totalEl) totalEl.textContent = "₸0.00";
        return;
    }

    if (tableHeader) tableHeader.style.display = "grid";

    appCart.items.forEach(item => {
        itemsContainer.innerHTML += `
            <div class="mac-cart-item">
                <div class="item-meta">
                    <div class="item-icon-wrapper" style="padding: 4px; background: #fff;">
                        <img src="img/jpegmafia-logo.png" alt="logo" style="width: 100%; height: 100%; object-fit: contain;">
                    </div>
                    <span class="item-title-text">${item.product.title}</span>
                </div>
                <div class="item-qty-badge">
                    ${item.quantity}
                </div>
                <div class="item-price-tag">
                    ₸${(item.product.price * item.quantity).toLocaleString()}.00
                </div>
                <div>
                    <button class="mac-remove-btn" onclick="deleteItem(${item.product.id})" title="Remove item">
                        <i class="fa-regular fa-trash-can"></i>
                    </button>
                </div>
            </div>
        `;
    });

    const totalEl = document.getElementById("cartTotal");
    if (totalEl) totalEl.textContent = `₸${appCart.total().toLocaleString()}.00`;
}

window.deleteItem = function(id) {
    appCart.remove(id);
    renderCart();
};

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (appCart.items.length === 0) return;
        
        window.location.href = "checkout.html";
    });
}

document.addEventListener("DOMContentLoaded", renderCart);