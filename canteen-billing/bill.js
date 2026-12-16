var orderText = localStorage.getItem("canteenCurrentOrder");
var order;

function formatRupees(amount) {
  return "₹" + amount.toFixed(2);
}

if (orderText) {
  order = JSON.parse(orderText);

  document.getElementById("bill-heading").textContent = "Bill " + order.id;
  document.getElementById("student-display").textContent = order.studentName;
  document.getElementById("subtotal").textContent = formatRupees(order.subtotal);
  document.getElementById("gst").textContent = formatRupees(order.gst);
  document.getElementById("total").textContent = formatRupees(order.total);

  // Build bill rows as text nodes so item names display as plain text.
  var billItems = document.getElementById("bill-items");
  for (var i = 0; i < order.items.length; i++) {
    var item = order.items[i];
    var row = document.createElement("div");
    var description = document.createElement("span");
    var amount = document.createElement("span");

    row.className = "bill-row";
    description.textContent = item.name + " × " + item.quantity;
    amount.textContent = formatRupees(item.itemTotal);
    row.appendChild(description);
    row.appendChild(amount);
    billItems.appendChild(row);
  }
} else {
  document.getElementById("bill-heading").textContent = "No bill found";
  document.getElementById("student-display").textContent = "Create an order before viewing a bill.";
  document.getElementById("bill-items").hidden = true;
  document.querySelectorAll(".summary-row").forEach(function (row) {
    row.hidden = true;
  });
  document.getElementById("saved-message").hidden = true;
  document.getElementById("print-button").disabled = true;
}

document.getElementById("print-button").addEventListener("click", function () {
  window.print();
});
