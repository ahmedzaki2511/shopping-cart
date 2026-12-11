// Add button: tell Python to add the item, then refresh the cart
function addItem(name) {
    fetch("/add/" + name)
        .then(function () {
            showCart();
        });
}

// X button: tell Python to remove one, then refresh the cart
function removeItem(name) {
    fetch("/remove/" + name)
        .then(function () {
            showCart();
        });
}

// Ask Python for the cart data and draw the table
function showCart() {
    fetch("/cart")
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            var html = "";

            for (var i = 0; i < data.rows.length; i++) {
                var row = data.rows[i];
                var subtotal = row.price * row.qty;

                html += `<tr>
                    <td>${row.name}</td>
                    <td>${row.price}$</td>
                    <td>${row.qty}</td>
                    <td>${subtotal.toFixed(2)}$</td>
                    <td><button onclick="removeItem('${row.name}')">X</button></td>
                </tr>`;
            }

            document.getElementById("cartRows").innerHTML = html;
            document.getElementById("total").innerHTML = data.total.toFixed(2) + "$";
        });
}

// Show the cart when the page opens
showCart();