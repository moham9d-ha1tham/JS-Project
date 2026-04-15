const productsCart = document.querySelector(".productsCart .container .row");
const sectionPrice = document.querySelector(".sectionPrice");
const sectionPriceRow = document.querySelector(".sectionPriceRow");
const sectionFavourites = document.querySelector(
  ".sectionFavourites .container .row",
);
let cart = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];
let favourites = localStorage.getItem("favourites")
  ? JSON.parse(localStorage.getItem("favourites"))
  : [];
function appearProductsInCart() {
  if (cart.length == 0) {
    sectionPrice.style = "display:none; height: 0px !important";
    return `<div class="notFound mt-4 fs-4 fw-semibold textSecondaryColor">
    No Products in Cart
           </div>`;
  } else {
    sectionPriceRow.innerHTML = `
          <div class="text-center textPrimaryColor rounded-3 fs-4 fw-semibold">
            <span class="totalPrice fs-5">
              ${totalPrice()}
            </span>
          </div>
    `;
    return cart
      .map((product) => {
        return `
      <div class="col-12 col-md-6 col-lg-4 mb-4">
        <div class="productInCart rounded-4 p-3">
          <div class="row justify-content-center align-items-center">
            <div class="col-4">
              <img class="img-fluid rounded-4" src="${product.backImage}" alt="">
            </div>
            <div class="col">
              <h3 class="textSecondaryColor">${product.name}</h3>
              <p class="mb-2">Category: ${product.category}</p>
              <p data-id="${product.id}" class="showQuantityIcon mb-0">${showQuantity(product.id)}</p>
              <p>
                Quantity:
                <span class="qty" data-id="${product.id}">
                  ${product.quantity}
                </span>
              </p>
              <p>
                <span
                  class="increaseQuantity"
                  data-id="${product.id}"
                  onclick="increase(this)">
                  <i class="fa-solid fa-plus me-2 fs-5 p-1 rounded-3 border border-secondary btn"></i>
                </span>
                <span
                  class="decreaseQuantity"
                  data-id="${product.id}"
                  onclick="decrease(this)">
                  <i class="fa-solid fa-minus fs-5  me-2 fs-5 p-1 rounded-3 border border-secondary btn"></i>
                </span>
              </p>
              <button
                class="btn btn-outline-danger d-block ms-auto"
                data-id="${product.id}"
                onclick="removeProduct(this)">
                Remove From Cart
              </button>
            </div>
          </div>
        </div>
      </div>
      `;
      })
      .join("");
  }
}

function appearProductsInFavourites() {
  if (favourites.length === 0) {
    return `<div class="notFound mt-4 fs-4 fw-semibold textSecondaryColor">
    No Products in Favourites
    </div>`;
  } else {
    return favourites
      .map((product) => {
        return `
      <div class="col-12 col-md-6 col-lg-4 mb-4">
        <div class="rounded-4">
          <div class="card p-3 pb-0 text-center">
            <div class="card-img-top">
              <img class="img-fluid rounded-4" src="${product.backImage}" alt="">
            </div>
            <div class="card-body">
              <h3 class="textSecondaryColor fs-4">${product.name}</h3>
              <p class="mb-3">Category: ${product.category}</p>
              <span data-id="${product.id}" class="favouriteIcon" onclick="removeFromFavourites(this)">
                <i class="fa-solid fa-heart fs-4 textPrimaryColor"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
      `;
      })
      .join("");
  }
}
function totalPrice() {
  let total = 0;
  cart.forEach((item) => {
    total += item.quantity * item.price;
  });
  return `Total Price: $${total}`;
}

productsCart.innerHTML = appearProductsInCart();
sectionFavourites.innerHTML = appearProductsInFavourites();
function showQuantity(productId) {
  const product = cart.find((item) => item.id === productId);
  return `Price: $${product.quantity * product.price}`;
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
    decreaseBtn.style.opacity = "1";
    decreaseBtn.style.pointerEvents = "auto";
    document.querySelector(".totalPrice").innerHTML = totalPrice();
    document.querySelector(`.showQuantityIcon[data-id="${id}"]`).textContent =
      showQuantity(product.id);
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
    increaseBtn.style.opacity = "1";
    increaseBtn.style.pointerEvents = "auto";
    document.querySelector(".totalPrice").innerHTML = totalPrice();
    document.querySelector(`.showQuantityIcon[data-id="${id}"]`).textContent =
      showQuantity(product.id);
  } else {
    btn.style.opacity = ".5";
    btn.style.pointerEvents = "none";
  }
}
function removeProduct(btn) {
  const id = +btn.dataset.id;
  cart = cart.filter((item) => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(cart));
  productsCart.innerHTML = appearProductsInCart();
  sectionPriceRow.innerHTML = `
        <div class="text-center textPrimaryColor rounded-3 fs-4 fw-semibold">
          <span class="totalPrice fs-5">
            ${totalPrice()}
          </span>
        </div>
  `;
}
function removeFromFavourites(icon) {
  const id = +icon.dataset.id;
  const favouriteIcon = document.querySelector(
    `.favouriteIcon[data-id="${id}"]`,
  );
  favourites = favourites.filter((item) => item.id !== id);
  localStorage.setItem("favourites", JSON.stringify(favourites));
  sectionFavourites.innerHTML = appearProductsInFavourites();
}

document.querySelector(".logout").addEventListener("click", (e) => {
  e.preventDefault();
  sectionPrice.style = "display:none; height: 0px !important";
  productsCart.innerHTML = `<div class="notFound mt-4 fs-4 fw-semibold textSecondaryColor">
                              No Products in Cart
                            </div>`;
  sectionFavourites.innerHTML = `<div class="notFound mt-4 fs-4 fw-semibold textSecondaryColor">
                                  No Products in Favourites
                                </div>`;
});
