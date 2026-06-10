function addProduct(product, quantity = 1) {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const existing =
        cart.find(
            item => item.product.id === product.id
        );

    if (existing) {

        existing.quantity += quantity;

    } else {

        cart.push({
            product,
            quantity
        });
    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added to cart");

    updateCartCounter();
}

function updateCartCounter() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    document
        .querySelectorAll(".cart-count")
        .forEach(el => {
            el.textContent = count;
        });
}