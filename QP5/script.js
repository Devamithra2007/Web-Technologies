const readline = require("readline");

const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let products = [];
let total = 0;

function calculateBill() {
    let discount = total > 2000 ? total * 0.10 : 0;
    let finalAmount = total - discount;

    console.log("\nTotal Bill: ₹" + total.toFixed(2));
    console.log("Discount: ₹" + discount.toFixed(2));
    console.log("Final Payable Amount: ₹" + finalAmount.toFixed(2));

    input.close();
}

function getProduct(index) {
    if (index < 3) {
        input.question("Enter quantity for Product " + (index + 1) + ": ", quantity => {
            input.question("Enter unit price for Product " + (index + 1) + ": ₹", price => {
                products[index] = {
                    quantity: Number(quantity),
                    price: Number(price)
                };

                total += products[index].quantity * products[index].price;
                getProduct(index + 1);
            });
        });
    } else {
        calculateBill();
    }
}

getProduct(0);