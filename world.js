// Prices of three products
let product1 = Number(prompt("Enter price of Product 1:"));
let product2 = Number(prompt("Enter price of Product 2:"));
let product3 = Number(prompt("Enter price of Product 3:"));

// Calculate total bill
let totalBill = product1 + product2 + product3;

console.log("Total Bill: Rs.", totalBill);

// Apply 10% discount if bill is Rs. 5000 or more
let finalAmount;

if (totalBill >= 5000) {
    let discount = totalBill * 0.10;
    finalAmount = totalBill - discount;
} else {
    finalAmount = totalBill;
}

// Display final amount
alert("Final Amount: Rs. " + 2000);