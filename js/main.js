document.addEventListener("DOMContentLoaded", () => {//On attends que le DOM soit complétement chargé avant d'executer notre code
  //On recupere l'element qui va afficher le prix
   const totalPriceEl = document.querySelector(".total-price .total");
  const listProducts = document.querySelector(".list-products");

  // Met à jour le prix total
  function updateTotal() {
    let total = 0;

    listProducts.querySelectorAll(".card-body").forEach(product => {
      const qty = parseInt(product.querySelector(".quantity").textContent, 10);
      if (qty > 0) {
        const price = parseFloat(product.querySelector(".unit-price").textContent.replace("$", "").trim());
        total += price * qty;
      }
    });

    totalPriceEl.textContent = total.toFixed(2) + " $";
  }

  // Gestion des clics
  listProducts.addEventListener("click", (e) => {
    const target = e.target;
    const productCardBody = target.closest(".card-body");
    if (!productCardBody) return;

    // + quantité
    if (target.classList.contains("fa-plus-circle")) {
      const qtySpan = productCardBody.querySelector(".quantity");
      qtySpan.textContent = parseInt(qtySpan.textContent, 10) + 1;
      updateTotal();
    }

    // - quantité
    if (target.classList.contains("fa-minus-circle")) {
      const qtySpan = productCardBody.querySelector(".quantity");
      let qty = parseInt(qtySpan.textContent, 10);
      if (qty > 0) {
        qty--;
        qtySpan.textContent = qty;
        updateTotal();
      }
    }

    // Supprimer le produit
    if (target.classList.contains("fa-trash-alt")) {
      productCardBody.remove();
      updateTotal();
    }

    // Coeur like
    if (target.classList.contains("fa-heart")) {
      target.classList.toggle("liked");
    }
  });

  // Initialisation du total
  updateTotal();
});
