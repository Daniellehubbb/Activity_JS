// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];

// Start coding here...
//Task 1
const itemTotals = cart.map(item => {return {...item,total: item.price * item.quantity};
});

const itemTotalsDisplay = itemTotals
  .map(item => `${item.name} - Qty: ${item.quantity}, Total: ₱${item.total}`).join("<br>");
document.getElementById("item-totals").innerHTML = itemTotalsDisplay;

// Task 2
const itemDescriptions = cart.map(item => `${item.name} - ₱${item.price}`).join("<br>");
document.getElementById("item-descriptions").innerHTML = itemDescriptions;

// Task 3
const cartTotal = cart.reduce((acc, item) => acc + item.price * item.quantity,0);
document.getElementById("cart-total").innerHTML = cartTotal;
