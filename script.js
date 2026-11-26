alert("Hello, World!");

const listProducts = document.querySelector(".list-products");
const totalDisplay = document.querySelector(".total");

function updateTotal() {
  const products = listProducts.querySelectorAll(".product");
  let total = 0;

  listProducts.querySelectorAll(".card").forEach((card) => {
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
    total += quantity * unitPrice;
  });

  console.log("Total:", total);
  totalDisplay.textContent = `${total.toFixed(2)} $`;
}

