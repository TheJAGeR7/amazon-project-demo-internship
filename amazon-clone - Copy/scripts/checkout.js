import {
  cart,
  removeFromCart,
  updateCartDelivery,
  updateCartQuantityInf,
  saveToStorage,
  calculatePayment
} from "../data/cart.js";
import { getProduct } from "../data/products.js";
import formatMoney from "./utils/money.js";
import {
  generateDelivery,
  getDeliveryOption,
} from "../data/deliveryOptions.js";
import dayjs from "../../esm/index.js";
import { renderPayment } from "./payment.js";

function checkout() {
  let cartSummary = "";
  cart.forEach((cartItem) => {
    const matchingProduct = getProduct(cartItem.productId);

    const today = dayjs();

    const deliveryVar = getDeliveryOption(cartItem.deliveryId);
    const deliveryDate = today.add(deliveryVar.day, "days");
    cartItem.date.arrives = deliveryDate.format("MMMM D");
    const dateString = deliveryDate.format("dddd, MMMM D");
    saveToStorage();
    cartSummary += `
   <div class="cart-item-container js-cart-container-${matchingProduct.id}">
            <div class="delivery-date">
              Delivery date:  <span>${dateString}</span> 
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src=${matchingProduct.image}>

              <div class="cart-item-details">
                <div class="product-name">
                  ${matchingProduct.name}
                </div>
                <div class="product-price">
                  $${formatMoney(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${
                      cartItem.quantity
                    }</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-link">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-quantity-link" data-product-id="${
                    matchingProduct.id
                  }">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                 ${generateDelivery(matchingProduct.id, cartItem)}
              </div>
            </div>
          </div>
   `;
  });

  document.querySelector(".js-order-summary").innerHTML = cartSummary;
  document.querySelectorAll(".js-delete-quantity-link").forEach((link) => {
    link.addEventListener("click", () => {
      const id = link.dataset.productId;
      removeFromCart(id);
      document.querySelector(`.js-cart-container-${id}`).remove();
      renderPayment();
      updateCartQuantityInf("js-cart-quantity");
    });
  });

  document.querySelectorAll(".js-update-link").forEach((update) => {
    update.addEventListener("click", () => {
      checkout();
      renderPayment();
      updateCartQuantityInf("js-cart-quantity");
    });
  });

  document.querySelector(
    ".js-return-to-home-link"
  ).innerHTML = `${cart.length} items`;

  document.querySelectorAll(".js-delivery-option").forEach((element) => {
    const { productId, deliveryId } = element.dataset;
    element.addEventListener("click", () => {
      updateCartDelivery(productId, deliveryId);
      checkout();
      renderPayment();
    });
  });
}

checkout();
renderPayment();
document.getElementById('order-btn').addEventListener('click',()=>{
  const {total} = calculatePayment()
  const orders = {
    total,
    cartProducts: [...cart]
  }
  sessionStorage.setItem('order',JSON.stringify(orders))
})
