/* PRODUCT DATABASE */

const desserts = [
["Chocolate Cake",180,"Cakes","Chocolate cake with rich creamy frosting.","https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"],
["Strawberry Cupcake",85,"Cupcakes","Soft cupcake with strawberry frosting.","https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=600&q=80"],
["Glazed Donuts",65,"Pastries","Fresh donuts with sweet glaze.","https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=600&q=80"],
["Ice Cream",100,"Ice Cream","Creamy and refreshing ice cream.","https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"],
["Red Velvet Cake",200,"Cakes","Classic red velvet with cream cheese frosting.","https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=600&q=80"],
["Chocolate Cookies",55,"Cookies","Crunchy cookies with chocolate chips.","https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80"],
["French Toast",120,"Pastries","Golden toast with sweet toppings.","https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80"],
["Waffles",130,"Pastries","Golden waffles with delicious toppings.","https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=600&q=80"],
["Macarons",90,"Cookies","Colorful French macarons.","https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80"],
["Vanilla Cupcakes",75,"Cupcakes","Classic vanilla cupcake.","https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"],
["Cheesecake",160,"Cakes","Smooth and creamy cheesecake.","https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"],
["Brownies",70,"Cookies","Rich and fudgy chocolate brownies.","https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"],
["Strawberry Shortcake",190,"Cakes","Soft cake layered with strawberries.","https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80"],
["Fudge Brownies",85,"Cookies","Extra chocolatey fudge brownies.","https://images.unsplash.com/photo-1515037893149-de7f840978e2?auto=format&fit=crop&w=600&q=80"],
["Chocolate Ice Cream",90,"Ice Cream","Rich chocolate ice cream.","https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=600&q=80"],
["Blueberry Muffin",75,"Pastries","Fresh blueberry muffin.","https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=600&q=80"],
["Chocolate Truffles",120,"Cookies","Delicate chocolate truffles.","https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=600&q=80"],
["Strawberry Ice Cream",95,"Ice Cream","Sweet strawberry ice cream.","https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=600&q=80"],
["Honey Pancakes",140,"Pastries","Fluffy pancakes with honey.","https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80"],
["Chocolate Donuts",70,"Pastries","Chocolate-covered fluffy donuts.","https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80"],
["Strawberry Parfait",150,"Others","Creamy parfait with strawberries.","https://images.unsplash.com/photo-1488900128323-21503983a07e?auto=format&fit=crop&w=600&q=80"],
["Mini Cupcakes",100,"Cupcakes","A cute collection of mini cupcakes.","https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=600&q=80"],
["Chocolate Eclairs",110,"Pastries","French pastry filled with cream.","https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=600&q=80"],
["Croissants",80,"Pastries","Buttery and flaky croissants.","https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"],
["Cinnamon Rolls",95,"Pastries","Soft rolls with cinnamon icing.","https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=600&q=80"],
["Caramel Pudding",65,"Others","Smooth pudding with caramel.","https://images.unsplash.com/photo-1551879400-111a9087cd86?auto=format&fit=crop&w=600&q=80"],
["Strawberry Cheesecake",175,"Cakes","Cheesecake topped with strawberries.","https://images.unsplash.com/photo-1524351199678-941a58a3df50?auto=format&fit=crop&w=600&q=80"],
["Apple Pie",130,"Pastries","Classic apple pie with sweet filling.","https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=600&q=80"],
["Chocolate Fudge Cake",220,"Cakes","Rich chocolate fudge cake.","https://images.unsplash.com/photo-1605807646983-377bc5a76493?auto=format&fit=crop&w=600&q=80"],
["Fruit Tart",145,"Pastries","Fresh fruit with creamy filling.","https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=600&q=80"],
["Chocolate Mousse",125,"Others","Light and creamy chocolate mousse.","https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?auto=format&fit=crop&w=600&q=80"],
["Milkshake",110,"Others","Cold and creamy milkshake.","https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"]
];

let cart = [];
let selectedCategory = "All";

/* DISPLAY PRODUCTS */

function displayProducts() {

    const container = document.getElementById("products");
    const search = document.getElementById("search").value.toLowerCase();

    container.innerHTML = "";

    const filtered = desserts
        .map((item,index)=>({...{item},index}))
        .filter(product => {
            const item = product.item;
            const matchesCategory =
                selectedCategory === "All" ||
                item[2] === selectedCategory;

            const matchesSearch =
                item[0].toLowerCase().includes(search) ||
                item[3].toLowerCase().includes(search);

            return matchesCategory && matchesSearch;
        });

    if(filtered.length === 0) {
        container.innerHTML =
        "<p>No desserts found. Try another search. ♡</p>";
        return;
    }

    filtered.forEach(product => {

        const item = product.item;
        const index = product.index;

        container.innerHTML += `
            <div class="card">
                <div class="product-img">
                    <img src="${item[4]}" alt="${item[0]}" loading="lazy"
                    onerror="this.onerror=null;this.src='assets/images/placeholder.svg';">
                    <span class="product-tag">${item[2]}</span>
                </div>

                <div class="product-details">
                    <h3>${item[0]}</h3>
                    <p class="description">${item[3]}</p>

                    <div class="product-bottom">
                        <span class="price">₱${item[1]}</span>
                        <button class="add"
                        onclick="addToCart(${index})">
                            + ADD TO BAG
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

/* CATEGORY FILTER */

function setCategory(category,button) {

    selectedCategory = category;

    document.querySelectorAll(".category")
    .forEach(btn=>btn.classList.remove("active"));

    button.classList.add("active");

    displayProducts();
}

/* ADD TO CART */

function addToCart(index) {

    const product = desserts[index];

    const existing = cart.find(item=>item.name===product[0]);

    if(existing) {
        existing.quantity++;
    } else {
        cart.push({
            name:product[0],
            price:product[1],
            quantity:1
        });
    }

    updateCart();
}

/* CART UPDATE */

function updateCart() {

    const container = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    container.innerHTML = "";

    if(cart.length===0) {
        container.innerHTML =
        "<p>Your cart is empty. Add your favorite desserts! ♡</p>";
    }

    cart.forEach((item,index)=> {

        total += item.price * item.quantity;
        count += item.quantity;

        container.innerHTML += `
            <div class="cart-item">

                <span>
                    <strong>${item.name}</strong><br>
                    ₱${item.price} each
                </span>

                <span class="quantity">
                    <button onclick="changeQuantity(${index},-1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${index},1)">+</button>
                </span>

                <strong>₱${item.price*item.quantity}</strong>

                <button class="remove"
                onclick="removeItem(${index})">Remove</button>

            </div>
        `;
    });

    document.getElementById("total").innerText =
        "Total: ₱"+total.toLocaleString("en-PH");

    document.getElementById("cartCount").innerText = count;
}

function changeQuantity(index,amount) {

    cart[index].quantity += amount;

    if(cart[index].quantity<=0) {
        removeItem(index);
    } else {
        updateCart();
    }
}

function removeItem(index) {
    cart.splice(index,1);
    updateCart();
}

/* CHECKOUT */

function openCheckout() {

    if(cart.length===0) {
        alert("Your cart is empty! Please add desserts first.");
        return;
    }

    document.getElementById("checkoutPanel").style.display="block";

    document.getElementById("checkoutPanel")
        .scrollIntoView({behavior:"smooth",block:"center"});
}

/* DELIVERY OR PICKUP */

function toggleAddress() {

    const method = document.getElementById("orderMethod").value;
    const area = document.getElementById("addressArea");
    const address = document.getElementById("address");

    if(method==="Pickup") {
        area.style.display="none";
        address.required=false;
    } else {
        area.style.display="block";
        address.required=true;
    }
}

/* PLACE ORDER */

document.getElementById("orderForm").addEventListener("submit",function(e){

    e.preventDefault();

    if(cart.length===0) {
        alert("Your cart is empty.");
        return;
    }

    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("phone").value;
    const method = document.getElementById("orderMethod").value;
    const address = document.getElementById("address").value;
    const payment = document.getElementById("payment").value;

    const total = cart.reduce(
        (sum,item)=>sum+item.price*item.quantity,0
    );

    let summary = cart.map(item=>
        item.name+" x "+item.quantity+
        " = ₱"+(item.price*item.quantity)
    ).join("<br>");

    document.getElementById("orderSummary").innerHTML=`
        <p><strong>Customer:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Order Method:</strong> ${method}</p>
        ${method==="Delivery" ? `<p><strong>Address:</strong> ${address}</p>` : ""}
        <p><strong>Payment:</strong> ${payment}</p>
        <hr style="margin:15px 0;border:1px solid #f0dce0">
        ${summary}
        <h3 style="margin-top:15px;color:#754653">Total: ₱${total}</h3>
    `;

    document.getElementById("checkoutPanel").style.display="none";
    document.getElementById("confirmation").style.display="block";

    cart=[];
    updateCart();

    document.getElementById("confirmation")
        .scrollIntoView({behavior:"smooth"});
});

/* NEW ORDER */

function newOrder() {

    document.getElementById("confirmation").style.display="none";
    document.getElementById("orderForm").reset();
    toggleAddress();

    document.getElementById("menu")
        .scrollIntoView({behavior:"smooth"});
}

/* INITIALIZE */

displayProducts();
updateCart();