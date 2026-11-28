
// ===== SHOPPING CART =====

// Store cart products
let cart = [];

// Get all Add to Cart buttons
const cartButtons = document.querySelectorAll(".add-to-cart");

// Get cart counter
const cartCount = document.querySelector("#cart-count");

// Add product to cart

cartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get product ID
        const productId = button.dataset.id;

        // Find the product card
        const productCard = button.closest(".product-card");

        // Get product information
        const product = {
            id: productId,
            name: productCard.dataset.name,
            price: Number(productCard.dataset.price),
            image: productCard.querySelector("img").src
        };

        // Check if product already exists
        const existingProduct = cart.find(function(item) {
            return item.id === productId;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                ...product,
                quantity: 1
            });

        }

        // Update cart counter
        updateCartCount();

        // Button feedback
        button.textContent = "Added ✓";

        setTimeout(function() {
            button.textContent = "Add to Cart +";
        }, 1200);

        // Display cart contents
        console.log(cart);

    });

});

// Update cart quantity counter

function updateCartCount() {

    const totalItems = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;

}



const searchInput = document.querySelector("#shop-search");

const searchForm = document.querySelector(".shop-search");

const products = document.querySelectorAll(".product-card");

const categoryButtons = document.querySelectorAll(
    ".categories button"
);

const noResults = document.querySelector(".no-results");

let selectedCategory = "all";

function filterProducts() {

    const searchTerm = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    products.forEach(function(product) {

        const name = product.dataset.name.toLowerCase();

        const category = product.dataset.category.toLowerCase();

        const matchesSearch = name.includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const shouldShow = matchesSearch && matchesCategory;

        product.hidden = !shouldShow;

        if (shouldShow) {
            visibleCount++;
        }

    });

    noResults.hidden = visibleCount > 0;

}

// Search while typing

searchInput.addEventListener("input", filterProducts);

// Prevent form reload

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    filterProducts();

});

// Category filtering

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});