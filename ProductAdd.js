const products = [
  { id: 1, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 2, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 3, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 4, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 5, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 6, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 7, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 8, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 9, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 10, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
{ id: 11, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
];

let cart = []; // Global cart array to store items

const productsContainer = document.querySelector(".products-container");

function renderProducts() {
    productsContainer.innerHTML = ''; // Clear existing content
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product-div");
        productDiv.innerHTML = `
          <div class="product-img">
            <img src="${product.image}" alt="${product.description}">
          </div>
          <div class="product-brand">
            <p>${product.brand}</p>
          </div>
          <div class="product-description">
            <p>${product.description}</p>
          </div>
          <div class="product-price">
            <p>$${product.price}</p>
          </div>
          <div class="product-buttons">
            <button class="buy-now">Buy Now</button>
            <button class="add-cart" data-product-id="${product.id}">Add to Cart</button>
          </div>
        `;
        productsContainer.appendChild(productDiv);
    });
}

// Render products and add event listeners after the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    productsContainer.addEventListener("click", (event) => {
        if (event.target.classList.contains("add-cart")) {
            const productId = parseInt(event.target.dataset.productId);
            const productToAdd = products.find(product => product.id === productId);

            if (productToAdd) {
                const existingCartItem = cart.find(item => item.id === productId);
                if (existingCartItem) {
                    existingCartItem.quantity += 1;
                } else {
                    cart.push({ ...productToAdd, quantity: 1 });
                }
                
                console.log("Cart updated:", cart);
                alert(`${productToAdd.description} added to cart!`);
            }
        }
    });
});