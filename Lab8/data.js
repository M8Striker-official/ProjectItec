/* her is the array used for practical */
const cart = [
    {
        product: {
            title: "Portrait of Marten Soolmans", 
            filename: "105070.jpg",
            price: 75.0
        },
        quantity: 3
    },
    {
        product: {
            title: "View of Houses ion Delft", 
            filename: "106060.jpg",
            price: 125.0
        },
        quantity: 1
    },
    {
        product: {
            title: "Woman Reading a Letter", 
            filename: "106050.jpg",
            price: 100.0
        },
        quantity: 2
    },
];

function calculateTotal(quantity,price) {
    return quantity*price;
};

function outputCartRow(item, total) {
    document.write("<tr>");
    document.write("<td><img src='images/" + item.product.filename + "'></td>");
    document.write("<td>" + item.product.title + "</td>");
    document.write("<td>" + item.quantity + "</td>");
    document.write("<td>$" + item.product.price.toFixed(2) + "</td>");
    document.write("<td>$" + total.toFixed(2) + "</td>");
    document.write("</tr>");
}

