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

listProducts.querySelectorAll(":scope > .card-body").forEach((article) => {
  const quantityElement = article.querySelector(".quantity");
  const incrementButton = article.querySelector(".fa-plus-circle");
  const decrementButton = article.querySelector(".fa-minus-circle");
  const removeButton = article.querySelector(".fa-trash-alt");
  const likeButton = article.querySelector(".fa-heart");

  incrementButton.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);
    quantity++;
    quantityElement.textContent = quantity;
    updateTotal();
  });

  decrementButton.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 0) {
      quantity--;
      quantityElement.textContent = quantity;
      updateTotal();
    }
  });

  removeButton.addEventListener("click", () => {
    article.remove();
    updateTotal();
  });

  likeButton.addEventListener("click", () => {
    likeButton.classList.toggle("liked");
  });
});

updateTotal();