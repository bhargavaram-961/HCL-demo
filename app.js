// Prices are stored here so the bill uses the same values as the menu.
var menuItems = [
  { key: "veg-biryani", name: "Veg Biryani", price: 120 },
  { key: "masala-dosa", name: "Masala Dosa", price: 60 },
  { key: "tea", name: "Tea", price: 15 }
];

var orderForm = document.getElementById("order-form");
var formMessage = document.getElementById("form-message");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();
  formMessage.textContent = "";

  var studentName = document.getElementById("student-name").value.trim();
  var purchasedItems = [];
  var subtotal = 0;

  if (!studentName) {
    formMessage.textContent = "Please enter the student name.";
    return;
  }

  // Read each quantity and add only items that were ordered.
  for (var i = 0; i < menuItems.length; i++) {
    var menuItem = menuItems[i];
    var quantityInput = document.getElementById(menuItem.key);
    var quantity = Number(quantityInput.value);

    if (quantityInput.value === "" || !Number.isInteger(quantity) || quantity < 0) {
      formMessage.textContent = "Enter a whole number quantity of zero or more for every item.";
      quantityInput.focus();
      return;
    }

    if (quantity > 0) {
      var itemTotal = menuItem.price * quantity;
      purchasedItems.push({
        name: menuItem.name,
        price: menuItem.price,
        quantity: quantity,
        itemTotal: itemTotal
      });
      subtotal += itemTotal;
    }
  }

  if (purchasedItems.length === 0) {
    formMessage.textContent = "Choose at least one food item.";
    return;
  }

  var orderNumber = Number(localStorage.getItem("canteenOrderNumber") || "1000") + 1;
  var order = {
    id: "ORD-" + orderNumber,
    studentName: studentName,
    items: purchasedItems,
    subtotal: subtotal,
    gst: subtotal * 0.05,
    total: subtotal * 1.05
  };

  // Keep the latest order and its sequence number in this browser.
  localStorage.setItem("canteenOrderNumber", String(orderNumber));
  localStorage.setItem("canteenCurrentOrder", JSON.stringify(order));
  window.location.href = "bill.html";
});
