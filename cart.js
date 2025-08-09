// Store cart globally
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productId, redirectToCheckout = false) {
    const productToAdd = products.find(product => product.id === productId);

    if (productToAdd) {
        const existingCartItem = cart.find(item => item.id === productId);
        if (existingCartItem) {
            existingCartItem.quantity += 1;
        } else {
            cart.push({ ...productToAdd, quantity: 1 });
        }
        
        saveCart(); // Save updated cart
        console.log("Cart updated:", cart);
        alert(`${productToAdd.description} added to cart!`);

        if (redirectToCheckout) {
            window.location.href = "checkout.html"; // Go to checkout
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    productsContainer.addEventListener("click", (event) => {
        if (event.target.classList.contains("add-cart")) {
            addToCart(parseInt(event.target.dataset.productId), false);
        }
        if (event.target.classList.contains("buy-now")) {
            const productId = parseInt(event.target.closest(".product-div").querySelector(".add-cart").dataset.productId);
            addToCart(productId, true);
        }
    });
});
