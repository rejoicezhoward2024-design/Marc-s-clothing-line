// script.js
const products = [
  {
    id: 1,
    name: "The Field Jacket",
    category: "Outerwear",
    price: 248,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    name: "Sculpted Wool Blazer",
    category: "Outerwear",
    price: 325,
    image: "https://images.unsplash.com/photo-1548624149-fb38ea8cd8d2?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    name: "Silk Column Shirt",
    category: "Tops",
    price: 156,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    name: "Relaxed Trouser",
    category: "Bottoms",
    price: 188,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    name: "Fine Rib Knit",
    category: "Tops",
    price: 124,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    name: "Wide Leg Pant",
    category: "Bottoms",
    price: 172,
    image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=85"
  }
];

let cart = [];

function showSignup() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("signupBox").classList.remove("hidden");
}

function showLogin() {
  document.getElementById("signupBox").classList.add("hidden");
  document.getElementById("loginBox").classList.remove("hidden");
}

function enterWebsite(email) {
  document.getElementById("authPage").classList.add("hidden");
  document.getElementById("website").classList.remove("hidden");
  renderProducts();
  showToast(`Welcome, ${email.split("@")[0]}!`);
}

document.getElementById("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const error = document.getElementById("loginError");

  if (!email.includes("@") || password.length < 6) {
    error.textContent = "Enter a valid email and a password with 6 or more characters.";
    return;
  }

  enterWebsite(email);
});

document.getElementById("signupForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const error = document.getElementById("signupError");

  if (!name || !email.includes("@") || password.length < 6) {
    error.textContent = "Please complete all fields correctly.";
    return;
  }

  enterWebsite(email);
});

function renderProducts(category = "All") {
  const productContainer = document.getElementById("products");
  const selectedProducts = products.filter(
    (product) => category === "All" || product.category === category
  );

  productContainer.innerHTML = selectedProducts.map((product) => `
    <article class="product">
      <div class="product-image" style="background-image: url('${product.image}')">
        <button onclick="addToCart(${product.id})" aria-label="Add ${product.name} to bag">+</button>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.category}<span>$${product.price}</span></p>
      </div>
    </article>
  `).join("");
}

function filterProducts(category, button) {
  document.querySelectorAll(".filters button").forEach((item) => {
    item.classList.remove("active");
  });

  button.classList.add("active");
  renderProducts(category);
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  cart.push(product);
  updateCart();
  showToast(`${product.name} added to your bag.`);
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("total").textContent = `$${total}`;

  if (!cart.length) {
    cartItems.innerHTML = "<p>Your bag is empty.</p>";
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${item.category}</p>
        <p>$${item.price}</p>
      </div>
      <button onclick="removeFromCart(${index})">Remove</button>
    </div>
  `).join("");
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

function openCart() {
  document.getElementById("cart").classList.add("open");
}

function closeCart() {
  document.getElementById("cart").classList.remove("open");
}

function checkout() {
  if (!cart.length) {
    showToast("Your bag is empty.");
    return;
  }

  cart = [];
  updateCart();
  closeCart();
  showToast("Order placed. Thank you for shopping!");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("newsletterEmail").value;
  const message = document.getElementById("newsletterMessage");

  if (email.includes("@")) {
    message.textContent = "Thank you for subscribing!";
    event.target.reset();
  }
});