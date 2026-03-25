import { getProduct } from "./products.js";
import { getDeliveryOption, deliveryOptions } from "./deliveryOptions.js";
import dayjs from "../../esm/index.js";

export let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

export function getFromCart(id) {
    let matchingProduct;
       cart.forEach((product)=>{
          if (product.productId === id){
             matchingProduct = product;
          }
       });
    return matchingProduct;
}

export function removeFromCart(productId) {
  let newCart = [];
  cart.forEach((cartItem) => {
    if (productId !== cartItem.productId) {
      newCart.push(cartItem);
    }
  });
  cart = newCart;
  saveToStorage();
}

export function addToCard(productId, quantityOption) {
  let matchingItem;
  cart.forEach((item) => {
    if (productId === item.productId) {
      matchingItem = item;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += quantityOption
  } else {
    const today = dayjs();
    const arrive = today.add(deliveryOptions[0].day, "days");
    cart.push({
      productId: productId,
      quantity: quantityOption,
      deliveryId: "1",
      date: {
        order: today.format("MMMM D"),
        arrives: arrive.format("MMMM D"),
      },
    });
  }
  saveToStorage();
}
export function saveToStorage() {
  sessionStorage.setItem("cart", JSON.stringify(cart));
}
export function updateCartDelivery(productId, deliveryId) {
  let matchingProduct;
  cart.forEach((product) => {
    if (product.productId === productId) {
      matchingProduct = product;
    }
  });

  matchingProduct.deliveryId = deliveryId;
  saveToStorage();
}

export function updateCartQuantityInf(name) {
  let cartQuantityTemp = 0;
  cart.forEach((item) => {
    cartQuantityTemp += item.quantity;
  });
  sessionStorage.setItem("cartQuantity", `${cartQuantityTemp}`);
  const obj = document.querySelector("." + name);
  obj.innerHTML = cartQuantityTemp;
}
export function calculatePayment() {
  let priceCents = 0;
  let shippingPrice = 0;
  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);
    priceCents += cartItem.quantity * product.priceCents;
    const delivery = getDeliveryOption(cartItem.deliveryId);
    shippingPrice += delivery.price;
  });

  const totalBeforeTax = shippingPrice + priceCents;
  const tax = totalBeforeTax * 0.1;
  const total = tax + totalBeforeTax;
  const result = {
    total: total,
    tax: tax,
    totalBeforeTax: totalBeforeTax,
    shippingPrice: shippingPrice,
    priceCents: priceCents,
  };
  return result;
}
