import formatMoney from "../scripts/utils/money.js";
import dayjs from "../../esm/index.js";

export const deliveryOptions = [
  {
    id: "1",
    day: "7",
    price: 0,
  },
  {
    id: "2",
    day: "3",
    price: 499,
  },
  {
    id: "3",
    day: "1",
    price: 799,
  },
];

export function generateDelivery(productId, cartItem) {
  const today = dayjs();

  let html = "";
  deliveryOptions.forEach((delivery) => {
    const priceString =
      delivery.price === 0 ? "Free" : `$${formatMoney(delivery.price)}`;
    const isChecked = delivery.id === cartItem.deliveryId;
    const deliveryDate = today.add(delivery.day, "days");
    const dateString = deliveryDate.format("dddd, MMMM D");
    html += `
      <div class="delivery-option js-delivery-option" data-product-id="${productId}" data-delivery-id="${
      delivery.id
    }">
         <input type="radio"
            ${isChecked ? "checked" : ""}
            class="delivery-option-input"
            name="delivery-option-${productId}">
         <div>
            <div class="delivery-option-date">
               ${dateString}
            </div>
            <div class="delivery-option-price">
               ${priceString} - Shipping
            </div>
         </div>
      </div>
      `;
  });

  return html;
}

export function getDeliveryOption(deliveryId) {
  let deliveryVar;
  deliveryOptions.forEach((delivery) => {
    if (delivery.id === deliveryId) deliveryVar = delivery;
  });
  return deliveryVar;
}