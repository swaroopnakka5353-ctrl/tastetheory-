let menu = [
    { name: "Burger", price: 120, img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
    { name: "Pizza", price: 250, img: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143" },
    { name: "Biryani", price: 180, img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a" },
    { name: "Fries", price: 100, img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5" },
    { name: "Fried Rice", price: 160, img: "https://images.unsplash.com/photo-1585032226651-759b368d7246" },
    { name: "Chicken fry", price: 220, img: "https://images.unsplash.com/photo-1626074353765-517a681e40be" },
    { name: "Dosa", price: 80, img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976" },
    { name: "Idli", price: 60, img: "https://images.unsplash.com/photo-1630383249896-424e482df921" },
    { name: "Ice Cream", price: 70, img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb" },
    { name: "Cold Drink", price: 50, img: "https://images.unsplash.com/photo-1544145945-f90425340c7e" },
    { name: "Coffee", price: 40, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085" },
    { name: "Tea", price: 30, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574" }
];

let cart = [];
let menuDiv = document.querySelector(".menu");

// display menu
function displayMenu(items) {
    menuDiv.innerHTML = "";

    items.forEach((item) => {
        let div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img src="${item.img}">
            <div class="card-content">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <span class="rating">⭐ 4.5</span>
            </div>
            <button onclick="addToCart('${item.name}')">Add</button>
        `;

        menuDiv.appendChild(div);
    });
}

// add to cart
function addToCart(name) {
    let item = menu.find(m => m.name === name);

    let found = cart.find(c => c.name === name);

    if (found) {
        found.qty += 1;
    } else {
        cart.push({ ...item, qty: 1 });
    }

    updateCart();
}

// update cart
function updateCart() {
    let cartList = document.getElementById("cart");
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, i) => {
        total += item.price * item.qty;

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price} x ${item.qty}
            <button onclick="decreaseQty(${i})">-</button>
            <button onclick="increaseQty(${i})">+</button>
            <button onclick="removeItem(${i})">Remove</button>
        `;

        cartList.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function increaseQty(index) {
    cart[index].qty += 1;
    updateCart();
}

function decreaseQty(index) {
    if (cart[index].qty > 1) {
        cart[index].qty -= 1;
    } else {
        cart.splice(index, 1);
    }
    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// search
document.getElementById("search").addEventListener("input", function () {
    let value = this.value.toLowerCase();

    let filtered = menu.filter(item =>
        item.name.toLowerCase().includes(value)
    );

    displayMenu(filtered);
});

// load page
window.onload = function () {
    displayMenu(menu);
}; 
 
 
 function placeOrder() {
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;
    let payment = document.getElementById("payment").value;

    if (!name || !address || !phone || !payment) {
        alert("Fill all details");
        return;
    }

    if (cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    let orderId = "FD" + Math.floor(Math.random() * 1000000);
    let orderTime = new Date().toLocaleString();

    localStorage.setItem("orderId", orderId);
    localStorage.setItem("orderTime", orderTime);

    cart = [];
    updateCart();

    window.location.href = "order.html";
}
function goToCheckout() {
    console.log("Cart data:", cart);  // debug

    if (!cart || cart.length === 0) {
        alert("Cart is empty");
        return;
    }

    localStorage.setItem("cartData", JSON.stringify(cart));
    window.location.href = "checkout.html";
}
window.onload = function () {
    displayMenu(menu);
};
window.onload = function () {
    displayMenu(menu);

    let loader = document.getElementById("loader");
    loader.style.display = "none";
};
function goToAddress() {
    if (!cart || cart.length === 0) {
        alert("Add item first");
        return;
    }

    localStorage.setItem("cartData", JSON.stringify(cart));
    window.location.href = "address.html";
}