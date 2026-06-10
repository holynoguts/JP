function updateHeader() {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = savedCart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach(el => {
        el.textContent = count;
    });

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const pageTitleEl = document.querySelector(".page-title");
    const authLink = document.querySelector('.menu-item[href="auth.html"]');

    if (currentUser && pageTitleEl) {
        pageTitleEl.innerHTML = `Welcome, ${currentUser.name}!`;
        
        if (authLink) {
            authLink.innerHTML = `<i class="fa-regular fa-user"></i> Profile`;
        }
    }
}

function logoutUser() {
    localStorage.removeItem("currentUser");
    alert("Logged out successfully.");
    window.location.href = "index.html"; 
}

document.addEventListener("DOMContentLoaded", updateHeader);