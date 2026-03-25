import { addToCard } from "../data/cart.js";
import { getProduct } from "../data/products.js";
import { initialCartQuantity } from "./main.js";
import formatMoney from "./utils/money.js";

const order = JSON.parse(sessionStorage.getItem('order'))

function renderOrder() {
  let html = '';
  order.cartProducts.forEach((element) => {
    const product = getProduct(element.productId);
    const arrivingDate = element.date.arrives;
    // const ordered = element.date.order;
    html += `
          <div class="order-details-grid">
            <div class="product-image-container">
              <img src="${product.image}">
            </div>

            <div class="product-details">
              <div class="product-name">
                ${product.name}
              </div>
              <div class="product-delivery-date">
                Arriving on: ${arrivingDate}
              </div>
              <div class="product-quantity">
                Quantity: ${element.quantity}
              </div>
              <button class="buy-again-button button-primary" 
              data-id=${element.productId}
              disabled="true">
                <img class="buy-again-icon" src="images/icons/buy-again.png">
                <span class="buy-again-message">Buy it again</span>
              </button>
            </div>

            <div class="product-actions">
              <a href="tracking.html?productId=${element.productId}">
                <button class="track-package-button button-secondary">
                  Track package
                </button>
              </a>
            </div>
          </div>
        </div>
        `
  });
  const orderHTML = `
    <div class="order-container">  
          <div class="order-header">
            <div class="order-header-left-section">
              <div class="order-date">
                <div class="order-header-label">Order Placed:</div>
                <div>${order.cartProducts[0].date.order}</div>
              </div>
              <div class="order-total">
                <div class="order-header-label">Total:</div>
                <div>$${formatMoney(order.total)}</div>
              </div>
            </div>

            <div class="order-header-right-section">
              <div class="order-header-label">Order ID:</div>
              <div>27cba69d-4c3d-4098-b42d-ac7fa62b7664</div>
            </div>
          </div>
          ${html}
    </div>
  `
  document.getElementById('js-order-grid').innerHTML = orderHTML
}

order ? renderOrder() : document.getElementById('js-order-grid').innerHTML ="You haven't ordered yet"
initialCartQuantity();
