// 1. Food products
const products = [
    {
        id: 1,
        name: "Foul",
        price: 15,
        description: "A traditional Egyptian dish made from fava beans.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    },
    {
        id: 2,
        name: "Foul with Eggs",
        price: 20,
        description: "Foul served with scrambled eggs.",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500"
    },
    {
        id: 3,
        name: "Potatoes",
        price: 15,
        description: "Crispy fried potatoes.",      
        image: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=500"
    },
    {
        id: 4,
        name: "Falafel",
        price: 15,
        description: "Deep-fried balls made from ground chickpeas.",
        image: "https://images.unsplash.com/photo-1547058881-aa0edd92aab3?w=500"
    },
    {
        id: 5,
        name: "Falafel with Eggs",
        price: 20,
        description: "Falafel served with scrambled eggs.",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500"
    },
    {
        id: 6,
        name: "Chips",
        price: 15,
        description: "Crispy fried potato chips.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 7,
        name: "Alexandrian Foul",
        price: 15,
        description: "A variation of the traditional foul dish, popular in Alexandria.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    }
];

// 2. Select products container
const productsContainer = document.getElementById("products");

// 3. Display products
function displayProducts() {
    productsContainer.innerHTML = "";
    products.forEach(function(product) {
        productsContainer.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p class="product-description">${product.description}</p>

                <p>${product.price} EGP</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}
// 4. Run function
displayProducts();
let cart = JSON.parse(localStorage.getItem("cart")) || [];
function addToCart(productId) {
    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    displayCart();
    saveCart();
}
function displayCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    cartContainer.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <p class="empty-cart">Your cart is empty 🛒</p>
        `;
    }

    cart.forEach(function(item) {
        total += item.price * item.quantity;

        cartContainer.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p>${item.price} EGP</p>
                </div>

                <div class="cart-actions">
                    <button onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    totalElement.textContent = total;
}
function changeQuantity(productId, amount) {
    const item = cart.find(function(product) {
        return product.id === productId;
    });

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(function(product) {
            return product.id !== productId;
        });
    }

    displayCart();
    saveCart();
}
function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });

    displayCart();
    saveCart();
}
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    alert("Order placed successfully! Total: " + total + " EGP");

    cart = [];
    saveCart();
    displayCart();
}

displayProducts();
displayCart();
