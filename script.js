let products = JSON.parse(localStorage.getItem("products")) || [
  {id: 1, name: "BD Home Jersey", price: 650, category: "jersey", img: "https://via.placeholder.com/250"},
  {id: 2, name: "Argentina Retro", price: 850, category: "jersey", img: "https://via.placeholder.com/250"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function loadProducts(list = products){
  const listDiv = document.getElementById("productList");
  if(!listDiv) return;
  listDiv.innerHTML = list.map(p => `
    <div class="card">
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p>৳${p.price}</p>
      <button onclick="addToCart(${p.id})" style="background:#22c55e; width:100%">Add to Cart</button>
    </div>
  `).join('');
}

function addToCart(id){
  let item = products.find(p => p.id === id);
  let existing = cart.find(c => c.id === id);
  if(existing) existing.qty++;
  else cart.push({...item, qty: 1});
  saveCart();
}

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCart();
}

function updateCart(){
  let html = "";
  let total = 0;
  cart.forEach((i, index)=>{
    total += i.price * i.qty;
    html += `<div style="display:flex; justify-content:space-between; margin-bottom:10px;">
      <span>${i.name} x${i.qty}</span>
      <button onclick="removeItem(${index})" style="background:red; color:white; padding:2px 5px">X</button>
    </div>`;
  });
  document.getElementById("cartItems").innerHTML = html || "Cart is empty";
  document.getElementById("total").innerText = total;
  document.getElementById("count").innerText = cart.length;
}

function removeItem(index){
  cart.splice(index, 1);
  saveCart();
}

function toggleCart(){
  document.getElementById("cartBox").classList.toggle("active");
}

function filter(type){
  if(type === "all") loadProducts();
  else loadProducts(products.filter(p => p.category === type));
}

function placeOrder(){
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  if(!name || !phone) return alert("Fill your details!");

  let msg = `*Order from 6M Clothing*%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Items:*%0A`;
  cart.forEach(i => msg += `- ${i.name} x${i.qty}%0A`);
  
  window.open(`https://wa.me/8801607387736?text=${msg}`);
  cart = [];
  saveCart();
}

function payBkash(){ alert("Send money to 01321719959, then click Confirm Order."); }
function payNagad(){ alert("Send money to 01321719959, then click Confirm Order."); }

loadProducts();
updateCart();
