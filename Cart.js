const cartList = document.getElementById("cartList");
const totalPriceEl = document.getElementById("totalPrice");

let cart = [];
let total = 0;

function addToCart(name, price){
    cart.push({name, price});
    total += price;
    updateCart();
}

function removeItem(index){
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
}

function updateCart(){
    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
        ${item.name} - ₹${item.price}
        <button class="remove" onclick="removeItem(${index})">Remove</button>
        `;

        cartList.appendChild(li);
    });

    totalPriceEl.innerText = total;
}