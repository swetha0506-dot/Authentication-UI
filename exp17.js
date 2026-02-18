const formTitle = document.getElementById("formTitle");
const emailField = document.getElementById("email");
const switchMode = document.getElementById("switchMode");
const submitBtn = document.getElementById("submitBtn");
const errorMsg = document.getElementById("errorMsg");

const authSection = document.getElementById("authSection");
const appSection = document.getElementById("appSection");

let isLogin = true;

/* SWITCH LOGIN / REGISTER */
switchMode.onclick = () => {
  isLogin = !isLogin;
  formTitle.innerText = isLogin ? "Login" : "Register";
  submitBtn.innerText = isLogin ? "Login" : "Register";
  emailField.style.display = isLogin ? "none" : "block";
  switchMode.innerText = isLogin ? "Register" : "Login";
  errorMsg.innerText = "";
};

/* VALIDATION + AUTH */
submitBtn.onclick = () => {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!username || !password || (!isLogin && !email)) {
    errorMsg.innerText = "All fields required!";
    return;
  }

  if (!isLogin) {
    // Register
    localStorage.setItem("user", JSON.stringify({ username, email, password }));
    alert("Registered Successfully!");
  } else {
    // Login
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser || storedUser.username !== username || storedUser.password !== password) {
      errorMsg.innerText = "Invalid Credentials!";
      return;
    }
  }

  authSection.classList.add("hidden");
  appSection.classList.remove("hidden");
};

/* PRODUCTS */
const products = [
  { id: 1, name: "Laptop", category: "electronics" },
  { id: 2, name: "Headphones", category: "electronics" },
  { id: 3, name: "T-Shirt", category: "fashion" },
  { id: 4, name: "Shoes", category: "fashion" }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");

function displayProducts(filter = "all") {
  productList.innerHTML = "";
  const filtered = filter === "all" ? products :
    products.filter(p => p.category === filter);

  filtered.forEach(p => {
    productList.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>${p.category}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

displayProducts();

/* FILTER */
categoryFilter.onchange = () => {
  displayProducts(categoryFilter.value);
};

/* CART */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(id) {
  cart.push(id);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart() {
  document.getElementById("cartCount").innerText = "🛒 " + cart.length;
}

updateCart();

/* LOGOUT */
function logout() {
  location.reload();
}
