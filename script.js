let cart = [];
const cartPanel = document.getElementById("cart-panel");
const cartIcon = document.getElementById("cart-icon");
const closeCart = document.getElementById("close-cart");
cartIcon.onclick = () => {
cartPanel.classList.add("active");
}
closeCart.onclick = () => {
cartPanel.classList.remove("active");
}
function addToCart(name, price){
cart.push({name, price});
updateCart();
}
function updateCart(){
let cartItems = document.getElementById("cart-items");
let total = document.getElementById("cart-total");
let finalTotal = document.getElementById("final-total");
cartItems.innerHTML = "";
let sum = 0;
cart.forEach((item,index)=>{
sum += item.price;
cartItems.innerHTML += `
 <div class="cart-item">
 <div>
 <h4>${item.name}</h4>
 <p>₦${item.price.toLocaleString()}</p>
23
 </div>
 <button onclick="removeItem(${index})" 
style="background:none;border:none;color:red;font-size:18px;cursor:pointer;">
 <i class="fas fa-trash"></i>
 </button>
 </div>
 `;
});
total.innerText = sum.toLocaleString();
finalTotal.innerText = (sum + 2000).toLocaleString();
}
function removeItem(index){
cart.splice(index,1);
updateCart();
}
function checkout(){
if(cart.length === 0){
alert("Cart is empty");
return;
}
let email = document.getElementById("customer-email").value;
if(email === ""){
alert("Enter your email");
return;
}
let totalAmount = cart.reduce((acc,item)=>acc+item.price,0) + 2000;
let handler = PaystackPop.setup({
key: "pk_test_374cd9d8161cd669f41e0c2e05a145c2c8561717",
email: email,
amount: totalAmount * 100,
currency: "NGN",
  
callback: function(response){
alert("Payment Successful! Ref: " + response.reference);
sendWhatsAppOrder(response.reference);
cart = [];
updateCart();
},
onClose: function(){
alert("Transaction Cancelled");
}
});
handler.openIframe();
}
function sendWhatsAppOrder(ref){
let message = "*NEW PAID ORDER*%0A%0A";
cart.forEach(item=>{
message += `${item.name} - ₦${item.price}%0A`;
});
message += `%0APayment Ref: ${ref}`;
window.open(`https://wa.me/message/VDZOUZ75OI4ZN1?text=${message}`,"_blank");
}

const loginIcon = document.querySelector(".fa-user");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

loginIcon.onclick = () => {
    loginModal.classList.add("active");
}

closeLogin.onclick = () => {
    loginModal.classList.remove("active");
}

document.querySelector(".newsletter button").onclick = () => {

    let email = document.querySelector(".newsletter input").value;

    if(email === ""){
        alert("Enter your email");
        return;
    }

    alert("Subscribed Successfully!");

}
const themeBtn = document.getElementById('theme-toggle');
themeBtn.onclick = () => {
document.body.classList.toggle('light-mode');

}

const menuBtn = document.getElementById('menu-bars');
const navbar = document.querySelector('.navbar');
menuBtn.onclick = () => {
navbar.classList.toggle('active');
}

const transporter = nodemailer.createTransport({
service:'gmail',
auth:{
user:process.env.EMAIL,
pass:process.env.PASSWORD
}
});
function sendReceipt(email,total){
transporter.sendMail({
from:process.env.EMAIL,
to:email,
subject:'Your Order Receipt',
html:`<h1>Thank You For Shopping</h1>
 <p>Total Paid: ₦${total}</p>`
});

}

fetch("http://localhost:5000/products")
.then(res=>res.json())
.then(data=>{
let container = document.querySelector(".products .box-container");

data.forEach(p=>{
container.innerHTML += `
<div class="box">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>₦${p.price}</p>
<button onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
</div>`;
});
});

function saveOrder(){

let orderData = {
items: cart,
total: cart.reduce((sum,i)=>sum+i.price*i.qty,0),
customer:{
name:document.getElementById("customerName").value,
phone:document.getElementById("customerPhone").value,
address:document.getElementById("customerAddress").value,
email:"customer@email.com"
}
};

fetch("http://localhost:5000/order",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(orderData)
});
}

function toggleDark(){
document.body.classList.toggle("dark");
}

function viewProduct(name, price, image){
document.body.innerHTML = `
<div style="padding:20px">
<img src="${image}" style="width:100%">
<h1>${name}</h1>
<p>₦${price}</p>
<button onclick="addToCart('${name}',${price})">Add to Cart</button>
</div>`;
}
const http        = require('http')
const express     = require('express')
const bodyParser  = require('body-parser')
const morgan      = require('morgan')
const cors        = require('cors')
const app         = module.exports = express()
const server      = http.createServer(app)
const port        = parseInt(process.env.PORT || 3000)

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(morgan('dev'))
app.use(cors({origin: true}))

// ADD (MOUNT) YOUR MIDDLEWARE (ROUTES) HERE
// ^^^ Example: app.use('/v1/kitten', require('./routes/kitten'))
app.use(notFound)
app.use(errorHandler)

server.listen(port)
  .on('error', console.error.bind(console))
  .on('listening', console.log.bind(console, 'Listening on ' + port));

function notFound(req, res, next) {
  res.status(404)
    .send({error: 'Url not found', status: 404, url: req.url})
}

function errorHandler(err, req, res, next) {
  console.error('ERROR', err)
  res.status(500)
    .send({error: err, url: req.url, status: 500})
}