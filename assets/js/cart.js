if (localStorage.getItem("loggedIn") !== "true")
  window.location.href = "login.html";

const cartContainer = document.getElementById("cart-items-list"),
  shippingSelect = document.getElementById("shipping"),
  deliveryInfo = document.getElementById("delivery-info"),
  checkoutBtn = document.getElementById("checkout-btn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
 
  cartContainer.innerHTML = "";
  let total = 0;
  cart.forEach((i, x) => {
    const itemTotal = parseFloat(i.price.replace("$", "")) * i.qty;
    total += itemTotal;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `<img src="${i.img}" alt="${i.title}">
      <div class="cart-item-details">
        <h5>${i.title}</h5><p>${i.price}</p>
        <div class="qty-controls">
          <button class="btn btn-sm btn-secondary" onclick="changeQty(${x},-1)">-</button>
          <span>${i.qty}</span>
          <button class="btn btn-sm btn-secondary" onclick="changeQty(${x},1)">+</button>
        </div>
      </div>
      <button class="remove-btn" onclick="removeItem(${x})">Remove</button>`;
    cartContainer.appendChild(div);
  });
  const shipping = parseFloat(shippingSelect.value);
  total += shipping;
  document.getElementById("cart-count").innerText = `${cart.length} Items`;
  document.getElementById("summary-items").innerText = cart.length;
  document.getElementById("total-cost").innerText = total.toFixed(2);
  deliveryInfo.style.display = shipping > 0 ? "block" : "none";
  checkoutBtn.disabled = cart.length === 0;


function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
function checkout() {
  if (cart.length === 0) {
    alert("Cart is empty.");
    return;
  }
  const shipping = parseFloat(shippingSelect.value);
  let delivery = null;
  if (shipping > 0)
    delivery = {
      address: document.getElementById("address").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
    };
  console.log({
    items: cart,
    shipping,
    delivery,
    total: parseFloat(document.getElementById("total-cost").innerText),
  });
  alert("Order placed! Check console.");
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

shippingSelect.addEventListener("change", displayCart);
displayCart();
