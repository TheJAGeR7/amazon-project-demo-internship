import { cart,calculatePayment } from "../data/cart.js";
import formatMoney from "./utils/money.js";

export function renderPayment(){
  const {total,tax,shippingPrice,priceCents,totalBeforeTax} = calculatePayment();
  const paymentHTML = ` <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${cart.length}):</div>
            <div class="payment-summary-money">$${formatMoney(priceCents)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$
            ${formatMoney(shippingPrice)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${formatMoney(totalBeforeTax)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${formatMoney(tax)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${formatMoney(total)}</div>
          </div>

          <button class="place-order-button button-primary" id="order-btn">
            Place your order
          </button>
          `;


          document.querySelector('.js-payment-summary').innerHTML = paymentHTML;
}