import { getFromCart } from "../data/cart.js"
import { getProduct } from "../data/products.js"

const url = new URL(window.location.href)
const productId = url.searchParams.get('productId')
const productCart = getFromCart(productId)
const product = getProduct(productId)


document.getElementById('content-main').innerHTML = `
   <div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="orders.html">
          View all orders
        </a>

        <div class="delivery-date">
          Arriving on ${productCart.date.arrives}
        </div>

        <div class="product-info">
          ${product.name}
        </div>

        <div class="product-info">
          Quantity: ${productCart.quantity}
        </div>

        <img class="product-image" src="${product.image}">

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label current-status">
            Shipped
          </div>
          <div class="progress-label">
            Delivered
          </div>
`