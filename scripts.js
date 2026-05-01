
let quantity = 0;

let count = 0;

function greetings() {
  quantity++;
  count++;
  document.getElementById("cart-count").textContent = count;  
  alert(`${quantity} product has been added to your cart!`);
}



