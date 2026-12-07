var isCanadian = true;

function calculateTax(amount, tax) {
  return amount * tax();
}

function calculateTotal(price, quantity, rate) {
  var amount = price * quantity;
  return amount + calculateTax(amount, function () {
    if (typeof rate === "number" && !isNaN(rate)) {
      return rate;
    }
    if (isCanadian) {
      return 0.05;
    } else {
      return 0.0;
    }
  });
}