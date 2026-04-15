class Product {
  constructor(id, name, price, category, frontImage, backImage) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.category = category;
    this.frontImage = frontImage;
    this.backImage = backImage;
  }
}

class ProductFavourite extends Product {
  constructor(id, name, price, category, frontImage, backImage) {
    super(id, name, price, category, frontImage, backImage);
  }
}

class ProductCart extends Product {
  constructor(id, name, price, category, frontImage, backImage, quantity) {
    super(id, name, price, category, frontImage, backImage);
    this.quantity = quantity;
  }
  totalPrice() {
    return this.price * this.quantity;
  }
}
const products = [
  new Product(
    1,
    "Black Bracelet",
    189,
    "Bracelets",
    "../images/frontManBracelet.jpeg",
    "../images/backManBracelet.jpeg",
  ),
  new Product(
    2,
    "Black Glasses",
    239,
    "Glasses",
    "../images/frontManGlasses.jpeg",
    "../images/backManGlasses.jpeg",
  ),
  new Product(
    3,
    "Silver Ring",
    289,
    "Rings",
    "../images/frontManRing.jpeg",
    "../images/backManRing.jpeg",
  ),
  new Product(
    4,
    "Golden Wallet",
    319,
    "Wallets",
    "../images/frontManWallet.jpeg",
    "../images/backManWallet.jpeg",
  ),
  new Product(
    5,
    "Silver Watch",
    369,
    "Watches",
    "../images/frontManWatch.jpeg",
    "../images/backManWatch.jpeg",
  ),
  new Product(
    6,
    "Emerald Bag",
    299,
    "Bags",
    "../images/frontWomanBag.jpeg",
    "../images/backWomanBag.jpeg",
  ),
  new Product(
    7,
    "Golden Bracelet",
    489,
    "Bracelets",
    "../images/frontWomanBracelet.jpeg",
    "../images/backWomanBracelet.jpeg",
  ),
  new Product(
    8,
    "Black Glasses",
    349,
    "Glasses",
    "../images/frontWomanGlasses.jpeg",
    "../images/backWomanGlasses.jpeg",
  ),
  new Product(
    9,
    "Golden Necklace",
    599,
    "Necklace",
    "../images/frontWomanNecklace.jpeg",
    "../images/backWomanNecklace.jpeg",
  ),
  new Product(
    10,
    "Silver Ring",
    389,
    "Rings",
    "../images/frontWomanRing.jpeg",
    "../images/backWomanRing.jpeg",
  ),
  new Product(
    11,
    "Silver Watch",
    319,
    "Watches",
    "../images/frontWomanWatch.jpeg",
    "../images/backWomanWatch.jpeg",
  ),
];

let favourites = localStorage.getItem("favourites")
  ? JSON.parse(localStorage.getItem("favourites"))
  : [];
let cart = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

//------------------------------------------
const sectionOfProducts = document.querySelector(".products .container .row");
const searchInput = document.querySelector("input[type='search']");
const labelSearch = document.querySelector(".labelSearch");
const searchBtn = document.querySelector(".search");
const select = document.querySelector(".form-select");
const cartIcon = document.querySelector(".cartIcon");
const cartOfProducts = document.querySelector(".cartOfProducts");
const cartContainer = document.querySelector(".cartContainer");
const productsQuantity = document.querySelector(".productsQuantity");
function elementsAreCreated(product) {
  function productCreated(product) {
    return (sectionOfProducts.innerHTML += `
      <div class="col-12 col-md-6 col-lg-4 mb-4">
          <div class="card productCard">
            <div class="imageContainer">
              <img class="card-img-top opacity-0 " src="${product.frontImage}" alt="">
              <img class="card-img-top  frontImage" src="${product.frontImage}" alt="">
              <img class="card-img-top  backImage" src="${product.backImage}" alt="">
            </div>
            <div class="card-body">
              <h3 class="card-title textPrimaryColor">${product.name}</h3>
              <p class="card-text">Category: ${product.category}</p>
              <p class="card-text">Price: $${product.price}</p>
              <div class="d-flex align-items-center justify-content-center">
                <span data-id="${product.id}" class="favouriteIcon" onClick="addToFavourite(this,${product.id})"></span>
                <button data-id="${product.id}" class="btn addToCartBtn" onClick="addToCart(this,${product.id})"></button>
              </div>
            </div>
          </div>
        </div>
    `);
  }
  productCreated(product);
  const favouriteIcon = document.querySelector(
    `.favouriteIcon[data-id="${product.id}"]`,
  );
  const addToCartBtn = document.querySelector(
    `.addToCartBtn[data-id="${product.id}"]`,
  );
  if (
    !localStorage.getItem("currentUser") ||
    localStorage.getItem("currentUser") === "null"
  ) {
    favouriteIcon.innerHTML = `<i class="fa-regular fa-heart fs-4  textSecondaryColor"></i>`;
  } else if (favourites.some((item) => item.id === product.id)) {
    favouriteIcon.innerHTML = `<i class="fa-solid fa-heart fs-4 textPrimaryColor"></i>`;
  } else {
    favouriteIcon.innerHTML = `<i class="fa-regular fa-heart fs-4 textSecondaryColor"></i>`;
  }
  if (
    !localStorage.getItem("currentUser") ||
    localStorage.getItem("currentUser") === "null"
  ) {
    addToCartBtn.textContent = "Add to cart";
    addToCartBtn.className = "btn addToCartBtn btnBorderPrimary ms-3";
  } else if (cart.some((item) => item.id === product.id)) {
    addToCartBtn.textContent = "Remove from cart";
    addToCartBtn.className =
      "btn addToCartBtn textSecondaryColorHover text-white ms-3";
  } else {
    addToCartBtn.textContent = "Add to cart";
    addToCartBtn.className = "btn addToCartBtn btnBorderPrimary ms-3";
  }
}
function addToFavourite(icon, productID) {
  const product = products.find((item) => item.id === productID);
  if (
    !localStorage.getItem("currentUser") ||
    localStorage.getItem("currentUser") === "null"
  ) {
    window.location.href = "login.html";
  } else if (favourites.some((item) => item.id === product.id)) {
    favourites = favourites.filter((item) => item.id !== product.id);
    localStorage.setItem("favourites", JSON.stringify(favourites));
    icon.innerHTML = `<i class="fa-regular fa-heart fs-4  textSecondaryColor"></i>`;
  } else {
    favourites.push(
      new ProductFavourite(
        product.id,
        product.name,
        product.price,
        product.category,
        product.frontImage,
        product.backImage,
      ),
    );
    localStorage.setItem("favourites", JSON.stringify(favourites));
    icon.innerHTML = `<i class="fa-solid fa-heart fs-4 textPrimaryColor"></i>`;
  }
}
function addToCart(btn, productID) {
  const product = products.find((item) => item.id === productID);
  const productAtCart = cart.find((item) => item.id === product.id);
  if (
    !localStorage.getItem("currentUser") ||
    localStorage.getItem("currentUser") === "null"
  ) {
    window.location.href = "login.html";
  } else if (cart.some((item) => item.id === product.id)) {
    cart[cart.indexOf(productAtCart)].quantity = 0;
    cart = cart.filter((item) => item.id !== product.id);
    localStorage.setItem("cart", JSON.stringify(cart));
    cartContainer.innerHTML = appendProductInCart(cart);
    productsQuantity.innerHTML = reduceProductsQuantity();
    btn.textContent = "Add to cart";
    btn.className = "btn addToCartBtn btnBorderPrimary ms-3";
  } else {
    cart.push(
      new ProductCart(
        product.id,
        product.name,
        product.price,
        product.category,
        product.frontImage,
        product.backImage,
        1,
      ),
    );
    localStorage.setItem("cart", JSON.stringify(cart));
    cartContainer.innerHTML = appendProductInCart(cart);
    productsQuantity.innerHTML = reduceProductsQuantity();
    btn.textContent = "Remove from cart";
    btn.className = "btn addToCartBtn textSecondaryColorHover text-white ms-3";
  }
}
function displayProducts() {
  sectionOfProducts.innerHTML = "";
  products.forEach((product) => {
    if (select.value === "name") {
      if (
        product.name
          .split(" ")[0]
          .toLowerCase()
          .includes(searchInput.value.toLowerCase())
      ) {
        elementsAreCreated(product);
      } else if (sectionOfProducts.innerHTML === "") {
        emptySectionProducts();
      }
    } else if (select.value === "category") {
      if (
        product.category.toLowerCase().includes(searchInput.value.toLowerCase())
      ) {
        elementsAreCreated(product);
      } else if (sectionOfProducts.innerHTML === "") {
        emptySectionProducts();
      }
    } else if (searchInput.value === "") {
      elementsAreCreated(product);
    } else {
      emptySectionProducts();
    }
  });
}
function emptySectionProducts() {
  sectionOfProducts.innerHTML = `<div class="notFound my-4 fs-4 fw-semibold textSecondaryColor">
            Product not found
          </div>`;
}
function appendProductInCart(productsInCart) {
  if (!cart || cart == "") {
    return `<div class="notFound fs-5 fw-semibold textSecondaryColor">
              No products added 
           </div>`;
  }
  return productsInCart
    .map((product) => {
      return `
    <div class="row mx-auto justify-content-space-between align-content-center">
      <div class="col-3 px-0">
      <img class="img-fluid" src="${product.backImage}" alt="${product.name}" />
      </div>
      <div class="col px-0 justify-content-center p-0">
        <p class="mb-0">${product.name}</p>
        <span
          class="increaseQuantity"
          data-id="${product.id}"
          onclick="increase(this)"
        >
          <i class="fa-solid fa-plus me-2 fs-5"></i>
        </span>
        <span
          class="decreaseQuantity"
          data-id="${product.id}"
          onclick="decrease(this)"
        >
          <i class="fa-solid fa-minus fs-5"></i>
        </span>
      </div>
      <div class="col-3 px-0 d-flex flex-column justify-content-between">
      <p class="mb-0"> Quantity:
        <span class="qty" data-id="${product.id}">
          ${product.quantity}
        </span>
      </p>
        <p data-id="${product.id}" class="showQuantityIcon mb-0">${showQuantity(product.id)}</p>
      </div>
    </div>
  `;
    })
    .join("");
}
function showQuantity(productId) {
  const product = cart.find((item) => item.id === productId);
  return `$${product.quantity * product.price}`;
}
function reduceProductsQuantity() {
  let quantity = 0;
  if (localStorage.getItem("cart")) {
    JSON.parse(localStorage.getItem("cart")).forEach((product) => {
      quantity += product.quantity;
    });
    return quantity;
  } else {
    return quantity;
  }
}
function increase(btn) {
  const id = +btn.dataset.id;
  const product = cart.find((item) => item.id === id);

  const decreaseBtn = document.querySelector(
    `.decreaseQuantity[data-id="${id}"]`,
  );
  if (product.quantity < 10) {
    product.quantity++;
    localStorage.setItem("cart", JSON.stringify(cart));
    document.querySelector(`.qty[data-id="${id}"]`).textContent =
      product.quantity;
    document.querySelector(`.showQuantityIcon[data-id="${id}"]`).textContent =
      showQuantity(product.id);
    decreaseBtn.style.opacity = "1";
    decreaseBtn.style.pointerEvents = "auto";
    productsQuantity.innerHTML = reduceProductsQuantity();
  } else {
    btn.style.opacity = ".5";
    btn.style.pointerEvents = "none";
  }
}
function decrease(btn) {
  const id = +btn.dataset.id;
  const product = cart.find((item) => item.id === id);
  const increaseBtn = document.querySelector(
    `.increaseQuantity[data-id="${id}"]`,
  );
  if (product.quantity > 1) {
    product.quantity--;
    localStorage.setItem("cart", JSON.stringify(cart));
    document.querySelector(`.qty[data-id="${id}"]`).textContent =
      product.quantity;
    document.querySelector(`.showQuantityIcon[data-id="${id}"]`).textContent =
      showQuantity(product.id);
    increaseBtn.style.opacity = "1";
    increaseBtn.style.pointerEvents = "auto";
    productsQuantity.innerHTML = reduceProductsQuantity();
  } else {
    btn.style.opacity = ".5";
    btn.style.pointerEvents = "none";
  }
}
cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  if (cartOfProducts.classList.contains("d-none")) {
    cartOfProducts.classList.replace("d-none", "d-block");
  } else {
    cartOfProducts.classList.replace("d-block", "d-none");
  }
});
document.querySelector(".logout").addEventListener("click", (e) => {
  e.preventDefault();

  const favouriteIcons = document.querySelectorAll(`.favouriteIcon`);
  const addToCartBtns = document.querySelectorAll(`.addToCartBtn`);
  favouriteIcons.forEach((icon) => {
    icon.innerHTML = `<i class="fa-regular fa-heart fs-4 textSecondaryColor"></i>`;
  });
  addToCartBtns.forEach((btn) => {
    console.log(btn);
    btn.textContent = "Add to cart";
    btn.className = "btn addToCartBtn btnBorderPrimary ms-3";
  });
});

cartContainer.innerHTML = appendProductInCart(cart);
productsQuantity.innerHTML = reduceProductsQuantity();
displayProducts();

searchInput.addEventListener("keyup", () => {
  if (searchInput.value !== "") {
    labelSearch.style =
      "transform: scale(1) translateY(-2rem) translateX(0) !important; color: var(--btn-color) !important; padding:0 !important; opacity: 0";
  } else {
    labelSearch.style =
      "transform: scale(1) translateY(.5rem) translateX(0) !important; color: var(--text-secondary) !important; padding:0 8px !important ; opacity: 1";
  }
});
searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  displayProducts();
});
