// Cart array
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update cart count
function updateCartCount() {
    document.getElementById('cart-count').innerText = cart.length;
}

// Toggle cart sidebar
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// Render cart items in sidebar
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <span>${item.name} - $${item.price}</span>
            <button onclick="removeFromCart(${index})">Remove</button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.innerText = total.toFixed(2);
    updateCartCount();
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Add product to cart
function addToCart(name, price) {
    cart.push({name, price});
    renderCart();
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

// Checkout
function checkout() {
    if(cart.length === 0){
        alert("Your cart is empty!");
        return;
    }
    alert(`Thanks for your purchase! Total: $${cart.reduce((a,b)=>a+b.price,0).toFixed(2)}`);
    cart = [];
    renderCart();
}

// Initial render
renderCart();
updateCartCount();
