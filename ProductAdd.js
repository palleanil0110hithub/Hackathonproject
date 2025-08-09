// ==== PRODUCTS DATA ====
const products = [
  { id: 1, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://tse3.mm.bing.net/th/id/OIP.JVAiUAQQOgGdimuUfP_UCAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 2, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://tse1.mm.bing.net/th/id/OIP.XOTN8ZNdt3iYejSMUQyjwgAAAA?w=417&h=626&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://img.freepik.com/premium-photo/college-boy-blazer-jeans-athletic-build-approachable-smile-isolated-white_878783-14487.jpg" },
  { id: 4, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://static.vecteezy.com/system/resources/previews/053/066/177/non_2x/handsome-man-in-casual-white-shirt-and-sunglasses-isolated-on-transparent-background-png.png" },
  { id: 5, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://static.vecteezy.com/system/resources/previews/053/066/177/non_2x/handsome-man-in-casual-white-shirt-and-sunglasses-isolated-on-transparent-background-png.png" },
  { id: 6, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://5.imimg.com/data5/XO/AE/MY-39077357/mens-check-shirts-1000x1000.jpg" },
  { id: 7, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://www.shutterstock.com/image-photo/cool-fashion-model-walking-one-600nw-2137576329.jpg" },
  { id: 8, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://www.shutterstock.com/image-photo/cool-fashion-model-walking-one-600nw-2137576329.jpg" },
  { id: 9, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://thumbs.dreamstime.com/b/young-man-standing-white-background-legs-crossed-looks-down-to-side-wearing-glasses-green-suit-jacket-young-118061304.jpg" },
  { id: 10, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://c8.alamy.com/comp/K223G0/stylish-smiling-young-man-wearing-in-jacket-isolated-on-white-K223G0.jpg" },
  { id: 11, brand: "Indian Garage", description: "Men's cotton relaxed fit shirt", price: 99, image: "https://c8.alamy.com/comp/K223G0/stylish-smiling-young-man-wearing-in-jacket-isolated-on-white-K223G0.jpg" },
];

// ==== GLOBAL CART ====
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ==== SAVE CART ====
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ==== ADD TO CART ====
function addToCart(productId, redirectToCheckout = false) {
  const productToAdd = products.find(product => product.id === productId);

  if (productToAdd) {
    const existingCartItem = cart.find(item => item.id === productId);
    if (existingCartItem) {
      existingCartItem.quantity += 1;
    } else {
      cart.push({ ...productToAdd, quantity: 1 });
    }

    saveCart();
    console.log("Cart updated:", cart);
    alert(`${productToAdd.description} added to cart!`);

    if (redirectToCheckout) {
      window.location.href = "checkout.html";
    }
  }
}

// ==== RENDER PRODUCTS ====
const productsContainer = document.querySelector(".products-container");

function renderProducts() {
  productsContainer.innerHTML = '';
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

// ==== EVENT LISTENERS ====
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
