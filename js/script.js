function updateTotal() {
  let total = 0;

  document.querySelectorAll(".product-row").forEach(row => {
    const checked = row.querySelector(".check").checked;
    const price = parseFloat(row.querySelector(".price").dataset.price);
    const qty = parseInt(row.querySelector(".qty").value);

    if (checked) {
      total += price * qty;
    }
  });

  document.getElementById("total-top").innerText = "$" + total;
  document.getElementById("total-bottom").innerText = "$" + total;
}

// Listen for ANY change
document.addEventListener("change", updateTotal);