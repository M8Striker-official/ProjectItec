const tax_rate = Number(prompt('Enter tax rate (0.10)'));
const shipping_threshold = Number(prompt('Enter shipping threshold (1000)'));

let subtotal = 0;
for (let i=0; i<cart.length; i++) {
    let rowTotal = calculateTotal(cart[i].quantity, cart[i].product.price);
    subtotal += rowTotal;
    outputCartRow(cart[i], rowTotal);
}

let tax = subtotal * tax_rate;

let shipping;
if (subtotal >= shipping_threshold) {
    shipping = 0;
} else {
    shipping = 40;
}

let grandTotal = subtotal + tax + shipping;
document.write("<tr class='totals'><td colspan='4'>Subtotal</td><td>$" + subtotal.toFixed(2) + "</td></tr>");
document.write("<tr class='totals'><td colspan='4'>Tax</td><td>$" + tax.toFixed(2) + "</td></tr>");
document.write("<tr class='totals'><td colspan='4'>Shipping</td><td>$" + shipping.toFixed(2) + "</td></tr>");
document.write("<tr class='totals'><td colspan='4' class='focus'>Grand Total</td><td class='focus'>$" + grandTotal.toFixed(2) + "</td></tr>");