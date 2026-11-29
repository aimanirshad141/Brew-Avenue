// Menu Data
const menuItems = [
{id:1,name:"Classic Cappuccino",category:"hot",price:4.50,image:"https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500",description:"Rich espresso topped with velvety steamed milk and a perfect layer of foam. A timeless classic.",ingredients:["Espresso","Steamed Milk","Milk Foam"],badge:"Popular"},
{id:2,name:"Signature Cold Brew",category:"cold",price:5.50,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",description:"Steeped for 20 hours for smooth, bold flavor. Served over ice with vanilla.",ingredients:["Cold Brew","Ice","Vanilla"],badge:"Refreshing"},
{id:3,name:"Caramel Macchiato",category:"specialty",price:6.00,image:"https://images.unsplash.com/photo-1534778101976-62847782c213?w=500",description:"Layers of vanilla, milk, espresso, and caramel drizzle. Sweet and irresistible.",ingredients:["Vanilla","Milk","Espresso","Caramel"],badge:"Chef's Pick"},
{id:4,name:"Vanilla Latte",category:"hot",price:5.00,image:"https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500",description:"Smooth espresso blended with steamed milk and house-made vanilla syrup.",ingredients:["Espresso","Steamed Milk","Vanilla Syrup"],badge:null},
{id:5,name:"Belgian Mocha",category:"specialty",price:6.50,image:"https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500",description:"Rich chocolate meets bold espresso, topped with whipped cream and cocoa.",ingredients:["Espresso","Chocolate","Whipped Cream","Cocoa"],badge:"New"},
{id:6,name:"Butter Croissant",category:"food",price:3.50,image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500",description:"Flaky, golden, and baked fresh every morning. Perfect companion to your brew.",ingredients:["Butter","Flour","Yeast","Sugar"],badge:null},
{id:7,name:"Iced Hazelnut Latte",category:"cold",price:5.75,image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",description:"Chilled espresso with creamy milk and roasted hazelnut flavor.",ingredients:["Espresso","Milk","Hazelnut","Ice"],badge:null},
{id:8,name:"Blueberry Muffin",category:"food",price:4.00,image:"https://images.unsplash.com/photo-1558326567-98ae2405596b?w=500",description:"Bursting with fresh blueberries and topped with crunchy streusel.",ingredients:["Blueberries","Flour","Sugar","Butter"],badge:"Fresh"},
{id:9,name:"Matcha Fusion Latte",category:"specialty",price:6.25,image: "static/images/matcha.jped.jpeg",description:"Ceremonial grade matcha blended with oat milk and honey. Earthy and energizing.",ingredients:["Matcha","Oat Milk","Honey"],badge:"Trending"},
{id:10,name:"Espresso Doppio",category:"hot",price:3.50,image:"https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500",description:"Double shot of pure, bold espresso. For the true coffee connoisseur.",ingredients:["Double Espresso"],badge:"Strong"},
{id:11,name:"Affogato",category:"specialty",price:5.50,image:"https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500",description:"Hot espresso poured over creamy vanilla gelato. A heavenly dessert-drink.",ingredients:["Espresso","Vanilla Gelato"],badge:"Dessert"},
{id:12,name:"Chocolate Chip Cookie",category:"food",price:3.00,image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500",description:"Warm, chewy cookie loaded with premium chocolate chips. Baked fresh daily.",ingredients:["Chocolate Chips","Butter","Flour","Brown Sugar"],badge:"Warm"}
];

// Cart
let cart = [];
let currentProduct = null;
let selectedSize = {name:"Medium",price:1};
let selectedExtras = [];

// Render Menu
function renderMenu(category='all'){
const grid = document.getElementById('menuGrid');
const filtered = category==='all' ? menuItems : menuItems.filter(i=>i.category===category);
grid.innerHTML = filtered.map(item=>`
<div class="menu-card reveal visible" data-id="${item.id}" onclick="openModal(${item.id})">
<div class="menu-card-img-wrapper">
<img src="${item.image}" alt="${item.name}" class="menu-card-img">
${item.badge?`<span class="menu-card-badge">${item.badge}</span>`:''}
</div>
<div class="menu-card-body">
<h3>${item.name}</h3>
<p>${item.description}</p>
<div class="menu-ingredients">
${item.ingredients.map(i=>`<span class="ingredient-tag">${i}</span>`).join('')}
</div>
<div class="menu-card-footer">
<span class="menu-price">$${item.price.toFixed(2)}</span>
<button class="menu-add-btn" onclick="event.stopPropagation();openModal(${item.id})"><i class="fas fa-plus"></i></button>
</div>
</div>
</div>
`).join('');
}
renderMenu();

// Category Filter
document.querySelectorAll('.menu-cat-btn').forEach(btn=>{
btn.addEventListener('click',()=>{
document.querySelectorAll('.menu-cat-btn').forEach(b=>b.classList.remove('active'));
btn.classList.add('active');
renderMenu(btn.dataset.category);
});
});

// Modal
function openModal(id){
currentProduct = menuItems.find(i=>i.id===id);
selectedSize = {name:"Medium",price:1};
selectedExtras = [];
document.getElementById('modalImg').src = currentProduct.image;
document.getElementById('modalTitle').textContent = currentProduct.name;
document.getElementById('modalDescription').textContent = currentProduct.description;
document.getElementById('modalIngredients').innerHTML = currentProduct.ingredients.map(i=>`<span class="ingredient-tag">${i}</span>`).join('');
document.querySelectorAll('.size-option').forEach(s=>s.classList.remove('selected'));
document.querySelector('.size-option[data-size="Medium"]').classList.add('selected');
document.querySelectorAll('.extra-option').forEach(e=>e.classList.remove('selected'));
updateModalTotal();
document.getElementById('productModal').classList.add('active');
document.body.style.overflow='hidden';
}

document.getElementById('modalClose').addEventListener('click',closeModal);
document.getElementById('productModal').addEventListener('click',e=>{
if(e.target.id==='productModal') closeModal();
});
function closeModal(){
document.getElementById('productModal').classList.remove('active');
document.body.style.overflow='';
}

// Size Selection
document.querySelectorAll('.size-option').forEach(opt=>{
opt.addEventListener('click',()=>{
document.querySelectorAll('.size-option').forEach(s=>s.classList.remove('selected'));
opt.classList.add('selected');
selectedSize = {name:opt.dataset.size,price:parseFloat(opt.dataset.price)};
updateModalTotal();
});
});

// Extras Selection
document.querySelectorAll('.extra-option').forEach(opt=>{
opt.addEventListener('click',()=>{
opt.classList.toggle('selected');
const extra = {name:opt.dataset.extra,price:parseFloat(opt.dataset.price)};
const idx = selectedExtras.findIndex(e=>e.name===extra.name);
if(idx>-1) selectedExtras.splice(idx,1);
else selectedExtras.push(extra);
updateModalTotal();
});
});

function updateModalTotal(){
if(!currentProduct) return;
const total = currentProduct.price + selectedSize.price + selectedExtras.reduce((s,e)=>s+e.price,0);
document.getElementById('modalTotal').textContent = '$'+total.toFixed(2);
}

// Add to Cart from Modal
document.getElementById('modalAddBtn').addEventListener('click',()=>{
const total = currentProduct.price + selectedSize.price + selectedExtras.reduce((s,e)=>s+e.price,0);
cart.push({
id: Date.now(),
name: currentProduct.name,
image: currentProduct.image,
size: selectedSize.name,
extras: selectedExtras.map(e=>e.name),
price: total
});
updateCart();
closeModal();
showToast('☕ '+currentProduct.name+' added to cart!');
});

// Cart Sidebar
document.getElementById('cartIcon').addEventListener('click',()=>{
document.getElementById('cartSidebar').classList.add('active');
});
document.getElementById('cartClose').addEventListener('click',()=>{
document.getElementById('cartSidebar').classList.remove('active');
});

function updateCart(){
const count = cart.length;
document.getElementById('cartCount').textContent = count;
const itemsEl = document.getElementById('cartItems');
if(cart.length===0){
itemsEl.innerHTML = '<div class="cart-empty"><i class="fas fa-mug-hot"></i><p>Your cart is empty<br><small>Add some delicious coffee!</small></p></div>';
document.getElementById('cartTotal').textContent = '$0.00';
return;
}
itemsEl.innerHTML = cart.map(item=>`
<div class="cart-item">
<img src="${item.image}" class="cart-item-img">
<div class="cart-item-info">
<h4>${item.name}</h4>
<div class="item-details">Size: ${item.size}${item.extras.length?' | '+item.extras.join(', '):''}</div>
<div class="item-price">$${item.price.toFixed(2)}</div>
</div>
<button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
</div>
`).join('');
const total = cart.reduce((s,i)=>s+i.price,0);
document.getElementById('cartTotal').textContent = '$'+total.toFixed(2);
}

function removeFromCart(id){
cart = cart.filter(i=>i.id!==id);
updateCart();
showToast('Item removed from cart');
}

// Checkout
document.getElementById('checkoutBtn').addEventListener('click', () => {
    

    if (cart.length === 0) {
        showToast('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const orderNum = 'BA' + Math.floor(Math.random() * 90000 + 10000);
    localStorage.setItem('lastOrderNumber', orderNum);
    fetch('http://127.0.0.1:5000/order', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        orderNumber: orderNum,
        items: cart,
        total: total
    })
})
.then(response => response.json())
.then(data => {
    console.log('Backend Order:', data);
})
.catch(error => {
    console.error('Backend Error:', error);
});
    

    const itemsHTML = cart.map(item => `
        <div style="display:flex;justify-content:space-between;
        padding:10px 0;border-bottom:1px solid #ead8c5;">
            <span>${item.name || item.title || item.id}</span>
            <span>Rs. ${item.price}</span>
        </div>
    `).join('');

    const successBox = document.createElement('div');

    successBox.style.cssText = `
        position:fixed;
        inset:0;
        background:rgba(30,15,10,0.82);
        display:flex;
        align-items:center;
        justify-content:center;
        z-index:99999;
        padding:20px;
    `;

    successBox.innerHTML = `
        <div style="
            background:#fff8f0;
            color:#3c2415;
            max-width:430px;
            width:100%;
            padding:35px 25px;
            border-radius:22px;
            text-align:center;
            box-shadow:0 15px 50px rgba(0,0,0,0.3);
        ">

            <div style="font-size:55px;margin-bottom:10px;">☕</div>

            <h2 style="font-family:Georgia;color:#6f4e37;margin:10px 0;">
                Order Confirmed!
            </h2>

            <p style="color:#8b4513;">
                Your coffee is being prepared with love 🤎
            </p>

            <div style="
                background:#f0e1d1;
                padding:15px;
                border-radius:12px;
                margin:20px 0;
            ">
                <p style="margin:5px;">Order Number</p>
                <h3 style="margin:5px;color:#6f4e37;">${orderNum}</h3>
            </div>

            <div style="text-align:left;">
                ${itemsHTML}
            </div>

            <h3 style="
                display:flex;
                justify-content:space-between;
                margin-top:20px;
                color:#5a3825;
            ">
                <span>Total</span>
                <span>Rs. ${total.toFixed(2)}</span>
            </h3>

            <p style="font-size:14px;color:#8b6b55;">
                Thank you for choosing Brew Avenue.
                <br>A little sip of happiness!
            </p>

            <button id="continueCoffee" style="
                background:#6f4e37;
                color:white;
                border:none;
                padding:13px 28px;
                border-radius:30px;
                cursor:pointer;
                font-size:15px;
                margin-top:15px;
            ">
                Continue Exploring ☕
            </button>
        </div>
    `;

    document.body.appendChild(successBox);

    cart = [];
    updateCart();

    document.getElementById('cartSidebar').classList.remove('active');

    document.getElementById('continueCoffee').addEventListener('click', () => {
        successBox.remove();
    });

});

// Build Your Own
const builderState = {base:null,milk:null,flavor:null,topping:null,size:null};
const builderPrices = {base:0,milk:0,flavor:0,topping:0,size:0};

document.querySelectorAll('.builder-choices').forEach(group=>{
const groupName = group.dataset.group;
const choices = group.querySelectorAll('.builder-choice');
choices.forEach(choice=>{
choice.addEventListener('click',()=>{
choices.forEach(c=>c.classList.remove('selected'));
choice.classList.add('selected');
builderState[groupName] = choice.dataset.value;
const cupLiquid = document.getElementById('cupLiquid');

if (groupName.toLowerCase().includes('base')) {
    cupLiquid.style.background = '#8B5E3C'; // Brown
}
else if (groupName.toLowerCase().includes('milk')) {
    cupLiquid.style.background = '#FFFDF5'; // White
}
else if (groupName.toLowerCase().includes('flavor')) {
    cupLiquid.style.background = '#E8D5B5'; // Cream
}
else if (groupName.toLowerCase().includes('topping')) {
    cupLiquid.style.background = '#C9A77C'; // Beige
}
builderPrices[groupName] = parseFloat(choice.dataset.price);
updateBuilderPreview();
});
});
});

function updateBuilderPreview(){
const list = document.getElementById('ingredientsList');
const totalEl = document.getElementById('builderTotal');
const liquid = document.getElementById('cupLiquid');
let html = '', total = 0;
for(const [k,v] of Object.entries(builderState)){
if(v){
html += `<div class="ingredient-item"><span>${v}</span><span>$${builderPrices[k].toFixed(2)}</span></div>`;
total += builderPrices[k];
}
}
list.innerHTML = html || '<p style="color:var(--mocha);font-style:italic">Select options to build your perfect cup...</p>';
totalEl.textContent = '$'+total.toFixed(2);
const count = Object.values(builderState).filter(v=>v!==null).length;
liquid.style.height = (count/5*100)+'%';

}       
document.getElementById('orderBtn').addEventListener('click',()=>{
const count = Object.values(builderState).filter(v=>v!==null).length;
if(count<3){showToast('Please select at least 3 options!');return;}
const total = Object.values(builderPrices).reduce((a,b)=>a+b,0);
const items = Object.values(builderState).filter(v=>v);
cart.push({
id:Date.now(),
name:'Custom Brew',
image:'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
size:builderState.size||'Medium',
extras:items,
price:total
});
updateCart();
showToast('☕ Custom brew added to cart!');
document.querySelectorAll('.builder-choice').forEach(c=>c.classList.remove('selected'));
for(const k in builderState) builderState[k]=null;
for(const k in builderPrices) builderPrices[k]=0;
updateBuilderPreview();
});

// Brew Avenue Seat Reservation
function bookSeat(name){

    const oldBooking = document.getElementById('seatBookingModal');
    if(oldBooking) oldBooking.remove();

    const modal = document.createElement('div');
    modal.id = 'seatBookingModal';

    modal.innerHTML = `
    <div style="
        position:fixed;
        inset:0;
        background:rgba(26,15,10,0.85);
        display:flex;
        justify-content:center;
        align-items:center;
        z-index:99999;
        padding:20px;
    ">
        <div style="
            background:#FFF8F0;
            width:100%;
            max-width:480px;
            padding:30px;
            border-radius:25px;
            position:relative;
            box-shadow:0 15px 50px rgba(0,0,0,0.3);
            color:#2C1810;
        ">

            <button onclick="document.getElementById('seatBookingModal').remove()"
            style="
                position:absolute;
                top:15px;
                right:18px;
                border:none;
                background:#D4A574;
                border-radius:50%;
                width:35px;
                height:35px;
                cursor:pointer;
                font-size:20px;
            ">×</button>

            <div style="text-align:center;margin-bottom:20px;">
                <div style="font-size:35px;">☕</div>
                <h2 style="color:#3C2415;font-family:Georgia;">
                    Reserve Your Cozy Corner
                </h2>
                <p style="color:#8B4513;">${name}</p>
                <p style="font-style:italic;color:#6F4E37;">
                    A little sip of happiness awaits you.
                </p>
            </div>

            <form id="seatReservationForm">

                <label>Your Name</label>
                <input name="customerName" type="text" placeholder="Enter your name" required
                style="width:100%;padding:12px;margin:8px 0 15px;border-radius:10px;border:1px solid #D4A574;box-sizing:border-box;">

                <label>Phone Number</label>
                <input name="phone" type="tel" placeholder="03XXXXXXXXX" required
                style="width:100%;padding:12px;margin:8px 0 15px;border-radius:10px;border:1px solid #D4A574;box-sizing:border-box;">

                <label>Reservation Date</label>
                <input name="date" type="date" required
                style="width:100%;padding:12px;margin:8px 0 15px;border-radius:10px;border:1px solid #D4A574;box-sizing:border-box;">

                <label>Reservation Time</label>
                <select name="time" required
                style="width:100%;padding:12px;margin:8px 0 15px;border-radius:10px;border:1px solid #D4A574;">
                    <option value="">Select Time</option>
                    <option>10:00 AM</option>
                    <option>12:00 PM</option>
                    <option>2:00 PM</option>
                    <option>4:00 PM</option>
                    <option>6:00 PM</option>
                    <option>8:00 PM</option>
                </select>

                <label>Number of Guests</label>
                <select name="guests" required
                style="width:100%;padding:12px;margin:8px 0 15px;border-radius:10px;border:1px solid #D4A574;">
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                </select>

                <label>Special Occasion</label>
                <select name="occasion"
                style="width:100%;padding:12px;margin:8px 0 20px;border-radius:10px;border:1px solid #D4A574;">
                    <option>Just Coffee ☕</option>
                    <option>Birthday 🎂</option>
                    <option>Coffee Date 💕</option>
                    <option>Friends Gathering 🌸</option>
                    <option>Celebration ✨</option>
                </select>

                <button type="submit" style="
                    width:100%;
                    padding:15px;
                    background:#3C2415;
                    color:#FFF8F0;
                    border:none;
                    border-radius:30px;
                    font-size:16px;
                    cursor:pointer;
                ">
                    Confirm My Reservation ☕
                </button>

            </form>
        </div>
    </div>`;

    document.body.appendChild(modal);

    document.getElementById('seatReservationForm').addEventListener('submit', async function(e){
    e.preventDefault();

    const formData = new FormData(this);
    const customer = formData.get('customerName');
    const date = formData.get('date');
    const time = formData.get('time');

    const bookingData = {
        name: customer,
        phone: formData.get('phone'),
        date: date,
        time: time,
        guests: formData.get('guests'),
        occasion: formData.get('occasion'),
        seating: name
    };

    try {
        const response = await fetch('http://127.0.0.1:5000/booking', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(bookingData)
        });

        const data = await response.json();

        if (!response.ok) {
            showToast('Reservation failed! Please try again.');
            return;
        }

        modal.innerHTML = `
        <div style="
            position:fixed;
            inset:0;
            background:rgba(26,15,10,0.85);
            display:flex;
            justify-content:center;
            align-items:center;
            z-index:99999;
            padding:20px;
        ">
            <div style="
                background:#FFF8F0;
                padding:40px 25px;
                border-radius:25px;
                text-align:center;
                max-width:420px;
                width:100%;
                color:#3C2415;
            ">
                <div style="font-size:55px;">☕🤎</div>

                <h2>Your Cozy Corner is Reserved!</h2>

                <p>Thank you, ${customer}!</p>
                <p><b>${name}</b></p>
                <p>📅 ${date}</p>
                <p>🕒 ${time}</p>
                <p>👥 ${formData.get('guests')} Guests</p>

                <p style="font-style:italic;">
                    A little sip of happiness awaits you.
                </p>

                <button onclick="document.getElementById('seatBookingModal').remove()"
                style="
                    padding:12px 30px;
                    background:#D4A574;
                    color:#3C2415;
                    border:none;
                    border-radius:30px;
                    cursor:pointer;
                ">Lovely! ☕</button>
            </div>
        </div>`;

    } catch (error) {
        console.error('Booking Error:', error);
        showToast('Cannot connect to server. Please try again!');
    }
});
}

// Navbar Scroll
window.addEventListener('scroll',()=>{
const nav = document.getElementById('navbar');
const top = document.getElementById('backToTop');
if(window.scrollY>100) nav.classList.add('scrolled');
else nav.classList.remove('scrolled');
if(window.scrollY>500) top.classList.add('visible');
else top.classList.remove('visible');
});

// Back to top
document.getElementById('backToTop').addEventListener('click',()=>{
window.scrollTo({top:0,behavior:'smooth'});
});

// Mobile Menu
document.getElementById('hamburger').addEventListener('click',()=>{
document.getElementById('navLinks').classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(l=>{
l.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('active'));
});

// Scroll Reveal
function revealOnScroll(){
document.querySelectorAll('.reveal').forEach(el=>{
const top = el.getBoundingClientRect().top;
if(top < window.innerHeight-100) el.classList.add('visible');
});
document.querySelectorAll('.timeline-item').forEach(item=>{
const top = item.getBoundingClientRect().top;
if(top < window.innerHeight-100) item.classList.add('visible');
});
}
window.addEventListener('scroll',revealOnScroll);
window.addEventListener('load',revealOnScroll);

// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial-item');
const dots = document.querySelectorAll('.testimonial-dot');
let currentT = 0;
function showT(i){
testimonials.forEach(t=>t.classList.remove('active'));
dots.forEach(d=>d.classList.remove('active'));
testimonials[i].classList.add('active');
dots[i].classList.add('active');
currentT = i;
}
dots.forEach(d=>d.addEventListener('click',()=>showT(parseInt(d.dataset.index))));
setInterval(()=>showT((currentT+1)%testimonials.length),5000);

// Newsletter
// Newsletter Subscribe - Backend
document.getElementById('newsletterForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = e.target.querySelector('input[type="email"]').value;

    try {
        const response = await fetch('http://127.0.0.1:5000/subscribe', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email: email })
        });

        const data = await response.json();

        if (response.ok) {
            showToast('☕ Welcome to Brew Avenue family!');
            e.target.reset();
        } else {
            showToast(data.error || 'Subscription failed!');
        }

    } catch (error) {
        showToast('Backend connection failed!');
    }
});

// Toast
function showToast(msg){
const t = document.getElementById('toast');
t.textContent = msg;
t.classList.add('show');
setTimeout(()=>t.classList.remove('show'),3000);
}

// Preloader
window.addEventListener('load',()=>{
setTimeout(()=>document.getElementById('preloader').classList.add('hidden'),1500);
});

console.log('☕ Brew Avenue - Crafted by Aiman Irshad | 2026');
// Add Mood Items to Cart
function addToCart(name, price) {
    cart.push({
        id: Date.now(),
        name: name,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500",
        size: "Medium",
        extras: [],
        price: price
    });

    updateCart();
    showToast(name + " added to cart!");
}
// Brew Avenue Newsletter Subscription
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = this.querySelector('input[type="email"]').value;

    const welcomeWindow = window.open("", "_blank");

    welcomeWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Brew Avenue Coffee Club</title>
            <style>
                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #2C1810;
                    font-family: Arial, sans-serif;
                    color: #FFF8F0;
                }

                .welcome-card {
                    text-align: center;
                    padding: 55px 30px;
                    max-width: 650px;
                    margin: 20px;
                    border: 1px solid #D4A574;
                    border-radius: 25px;
                    background: linear-gradient(145deg, #3C2415, #1A0F0A);
                    box-shadow: 0 0 35px rgba(212, 165, 116, 0.15);
                }

                .coffee-icon {
                    font-size: 65px;
                    margin-bottom: 20px;
                }

                h1 {
                    color: #D4A574;
                    font-size: 38px;
                }

                p {
                    color: #F5E6D3;
                    line-height: 1.8;
                }

                .email {
                    color: #D4A574;
                    margin: 20px 0;
                }

                button {
                    margin-top: 25px;
                    padding: 14px 28px;
                    border: none;
                    border-radius: 30px;
                    background: #D4A574;
                    color: #2C1810;
                    font-weight: bold;
                    cursor: pointer;
                }

                button:hover {
                    background: #FFF8F0;
                }
            </style>
        </head>

        <body>
            <div class="welcome-card">
                <div class="coffee-icon">☕</div>

                <h1>Welcome to Coffee Club!</h1>

                <p>You're officially part of the Brew Avenue family.</p>

                <p>
                    Get ready for exclusive offers, new coffee flavours,
                    special surprises and little moments of happiness
                    delivered straight to your inbox.
                </p>

                <div class="email">${email}</div>

                <p><i>Every great day begins with a little coffee.</i></p>

                <button onclick="window.close()">Back to Brew Avenue</button>
            </div>
        </body>
        </html>
    `);

    welcomeWindow.document.close();
});

async function sendContactMessage(event) {
    event.preventDefault();

    const name = prompt("Enter your name:");
    if (!name) return;

    const email = prompt("Enter your email:");
    if (!email) return;

    const subject = prompt("Enter message subject:");
    const message = prompt("Write your message:");

    if (!message) return;

    try {
        const response = await fetch("http://127.0.0.1:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                subject: subject || "",
                message: message
            })
        });

        const result = await response.json();

        if (response.ok) {
            alert("Your message has been sent to Brew Avenue!");
        } else {
            alert(result.error || "Message could not be sent.");
        }

    } catch (error) {
        alert("Backend is not connected. Please try again.");
    }
}
