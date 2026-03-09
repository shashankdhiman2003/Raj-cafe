function orderItem(item){

alert(item + " order placed successfully ☕");

}

function sendMessage(){

alert("Message sent successfully! We will contact you soon.");

}

let total = 0;

function addToCart(name, price){

let cart = document.getElementById("cart-items");

let item = document.createElement("p");

item.innerText = name + " - ₹" + price;

cart.appendChild(item);

total += price;

document.getElementById("total").innerText = total;

}
function orderAll(){

let cart = document.getElementById("cart-items");

if(cart.children.length === 0){

alert("Your cart is empty!");

}else{

alert("Your order has been placed successfully! ☕");

cart.innerHTML = "";

total = 0;

document.getElementById("total").innerText = total;

}

}