import { addToCard, updateCartQuantityInf } from "../data/cart.js";
import { products, renderResult } from "../data/products.js";
import formatMoney from "./utils/money.js";

function renderAmazon() {
  let productHTML = '';
  products.forEach((product) => {
    productHTML += `
      <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${formatMoney(product.priceCents)}
          </div>

          <div class="product-quantity-container">
            <select ${`id="${product.id + "option"}"`}>
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          ${product.extraInfoHtml()}

          <div class="added-to-cart">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-card-button" 
          data-product-id=${product.id}>
            Add to Cart
          </button>
        </div>
`;
  });
  return productHTML;
}

document.querySelector(".js-search-button").addEventListener("click", () => {
  const input = document.querySelector(".js-search-bar");
  if (input.value) {
    window.location.href = `index.html?search_query=${input.value}&searched=true
  `;
  } else {
    window.location.href = `index.html?searched=false`;
  }
});

document.querySelector(".js-search-bar").addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    const input = document.querySelector(".js-search-bar");
    if (input.value) {
      window.location.href = `index.html?search_query=${input.value}&searched=true
  `;
    } else {
      window.location.href = `index.html?searched=false`;
    }
  }
});

const search_query = window.location.href;
const url = new URL(search_query);
const paramValue = url.searchParams.get("searched");
if (paramValue !== "true") {
  if ('/amazon-clone/orders.html' !== window.location.pathname){
  const a = document.querySelector('.products-grid');
  console.dir(window.location)
   a.innerHTML = renderAmazon()
  }
} else {
  const search_name = url.searchParams.get("search_query");
  document.getElementById("js-products-grid").innerHTML =
    renderResult(search_name);
}
export function initialCartQuantity() {
  const cartQuantityObj = document.querySelector(".js-cart-quantity");
  let cartQuantity = sessionStorage.getItem("cartQuantity");
  cartQuantityObj.innerHTML = cartQuantity;
}
initialCartQuantity();
document.querySelectorAll(".js-add-to-card-button").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    const quantity = document.getElementById(productId + "option");
    const quantityList = quantity.querySelectorAll("option");
    for (let option of quantityList) {
      if (option.selected === true) {
        const quantityOp = parseInt(option.value);
        addToCard(productId, quantityOp);
      }
    }
    updateCartQuantityInf("js-cart-quantity");
  });
});
