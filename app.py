from flask import Flask, render_template, jsonify

app = Flask(__name__)

Items = {"Apple" : 0.99,"Banana" : 1.50,"Pear" : 1.99,"Dates" : 2.50}
Groceries = []


@app.route("/")
def home():
    return render_template("index.html", items=Items)


@app.route("/add/<Item>")
def add(Item):
    if Item not in Items:
        return f"{Item} are not available."
    else:
        Groceries.append(Item)
        return "Item added!"


@app.route("/remove/<Item>")
def remove(Item):
    if Item in Groceries:
        Groceries.remove(Item)
    return "Item removed!"


@app.route("/cart")
def cart():
    # total price of all items in the cart
    total = 0
    for item in Groceries:
        total += Items[item]

    # prepare data for each item in the cart
    rows = []
    for item in Items:
        qty = Groceries.count(item)
        if qty > 0:
            rows.append({"name": item, "price": Items[item], "qty": qty})

    return jsonify({"rows": rows, "total": total})


app.run()