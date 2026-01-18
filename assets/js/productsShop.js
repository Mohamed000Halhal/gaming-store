
document.addEventListener("DOMContentLoaded", () => {

  // تحميل العداد أول ما الصفحة تفتح
  updateCartCount();

  document.querySelectorAll(".add-to-cart-btn").forEach(btn => {
    btn.addEventListener("click", function () {

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const product = {
        title: this.dataset.title,
        price: "$" + this.dataset.price,
        img: this.dataset.img,
        qty: 1
      };

      const exist = cart.find(p => p.title === product.title);

      if (exist) {
        exist.qty++;
      } else {
        cart.push(product);
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      // تحديث عداد الكارت
      updateCartCount();

      // رسالة بسيطة (اختياري)
      this.innerText = "Added ✔";
      setTimeout(() => this.innerText = "Add to Cart", 1000);
    });
  });

  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const counter = document.getElementById("cartCount");
    if (counter) counter.innerText = count;
  }

});

