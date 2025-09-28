// Sample Product Data with Public Image URLs
const products = [
    { id: 1, name: "Noise-Cancelling Headphones", category: "electronics", price: 199.99, rating: 4.5, image: "headphone.jpg" },
    { id: 2, name: "JavaScript Definitive Guide", category: "books", price: 45.00, rating: 4.8, image: "jsbook.jpg" },
    { id: 3, name: "Cotton T-Shirt (Blue)", category: "clothing", price: 25.50, rating: 4.2, image: "tshirt.jpg" },
    { id: 4, name: "Smart Watch", category: "electronics", price: 249.99, rating: 4.1, image: "watch.jpg" },
    { id: 5, name: "Full Stack Development Book", category: "books", price: 60.00, rating: 4.9, image: "fullstack.jpg" },
    { id: 6, name: "Casual Denim Jeans", category: "clothing", price: 75.00, rating: 4.4, image: "jeans.webp" },
    { id: 7, name: "Portable Bluetooth Speaker", category: "electronics", price: 89.99, rating: 3.9, image: "Speaker_bluetooth.webp" },
];

// DOM Elements
const productList = document.getElementById('product-list');
const categoryFilter = document.getElementById('category-filter');
const sortBy = document.getElementById('sort-by');
const applyFiltersBtn = document.getElementById('apply-filters-btn');
const loadingMessage = document.getElementById('loading-message');

// Local Storage Key
const LOCAL_STORAGE_KEY = 'lastSortOption';

function loadLastSortOption() {
    const savedSort = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedSort) {
        sortBy.value = savedSort;
    }
}

function saveSortOption(sortValue) {
    localStorage.setItem(LOCAL_STORAGE_KEY, sortValue);
}

// *** OPTIMIZATION: Implemented loading="lazy" for images ***
function renderProducts(currentProducts) {
    productList.innerHTML = '';
    loadingMessage.style.display = 'none';

    if (currentProducts.length === 0) {
        productList.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 50px;">😔 No products match your criteria. Try adjusting your filters.</p>';
        return;
    }

    currentProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="card-content">
                <h3>${product.name}</h3>
                <p>Category: <strong>${product.category.toUpperCase()}</strong></p>
            </div>
            <div class="card-footer">
                <span class="price">$${product.price.toFixed(2)}</span>
                <span class="rating">${'★'.repeat(Math.round(product.rating))} (${product.rating})</span>
            </div>
        `;
        productList.appendChild(card);
    });
}

function applySorting(data, sortValue) {
    const sortedData = [...data];
    sortedData.sort((a, b) => {
        if (sortValue === 'price-asc') return a.price - b.price;
        if (sortValue === 'price-desc') return b.price - a.price;
        if (sortValue === 'rating-desc') return b.rating - a.rating;
        return 0;
    });
    return sortedData;
}

function applyFiltering(data, category) {
    if (category === 'all') return data;
    return data.filter(product => product.category === category);
}

function updateProductList() {
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortBy.value;

    saveSortOption(selectedSort);

    let filteredProducts = applyFiltering(products, selectedCategory);
    let finalProducts = applySorting(filteredProducts, selectedSort);

    // Simulate processing time for performance awareness
    productList.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">Processing...</p>';
    
    // Slight delay before rendering to prevent UI jank
    setTimeout(() => {
        renderProducts(finalProducts);
    }, 100); 
}

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    loadLastSortOption(); // Local Storage persistence
    updateProductList(); 
});

applyFiltersBtn.addEventListener('click', updateProductList);