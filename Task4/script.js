// --- Utility Function to generate Products (Simulated Data) ---
const PRODUCTS_DATA = [
    { id: 1, name: "Noise-Cancelling Headphones", price: 199.99, category: "electronics", rating: 4.5, img: "headphone.jpg" },
    { id: 2, name: "Cotton T-Shirt (Premium)", price: 29.50, category: "clothing", rating: 4.8, img: "tshirt.jpg" },
    { id: 3, name: "Smart Home Speaker", price: 79.99, category: "electronics", rating: 4.2, img: "Speaker_bluetooth.webp" },
    { id: 4, name: "Slim Fit Denim Jeans", price: 65.00, category: "clothing", rating: 4.1, img: "jeans.jpg" },
];

let currentProducts = [...PRODUCTS_DATA]; // Working copy of the products

// =======================================================
// --- STEP 1: WELCOME/BIO MESSAGE ---
// =======================================================

function updateWelcomeMessage() {
    const messageElement = document.getElementById('greetingMessage');
    const now = new Date();
    const hour = now.getHours();
    
    let greeting = 'Welcome!';
    if (hour < 12) {
        greeting = 'Good Morning';
    } else if (hour < 18) {
        greeting = 'Good Afternoon';
    } else {
        greeting = 'Good Evening';
    }

    const formattedDate = now.toLocaleDateString('en-US', { 
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
    });
    const formattedTime = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
    });

    const detailedMessage = `
        ${greeting}! Your development environment is online and running. 
        <br>It's currently ${formattedTime} on ${formattedDate}.
        <br>Use this dashboard to test core frontend interactions and integrations.
    `;
    
    messageElement.innerHTML = detailedMessage;
}


// =======================================================
// --- STEP 2: TO-DO LIST WITH LOCAL STORAGE ---
// =======================================================

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

function getTasks() {
    // Retrieve tasks from localStorage or return empty array
    const tasksJSON = localStorage.getItem('tasks');
    return tasksJSON ? JSON.parse(tasksJSON) : [];
}

function saveTasks(tasks) {
    // Save tasks array to localStorage
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
    const tasks = getTasks();
    taskList.innerHTML = ''; // Clear current list

    tasks.forEach(taskText => {
        const listItem = document.createElement('li');
        listItem.textContent = taskText;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.className = 'remove-btn';

        removeBtn.addEventListener('click', () => {
            removeTask(taskText);
        });

        listItem.appendChild(removeBtn);
        taskList.appendChild(listItem);
    });
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }

    const tasks = getTasks();
    if (!tasks.includes(taskText)) {
        tasks.push(taskText);
        saveTasks(tasks);
        renderTasks();
    }
    taskInput.value = '';
}

function removeTask(taskToRemove) {
    let tasks = getTasks();
    tasks = tasks.filter(task => task !== taskToRemove);
    saveTasks(tasks);
    renderTasks();
}


// =======================================================
// --- STEP 3: PRODUCT LISTING, FILTERING & SORTING ---
// =======================================================

const productListEl = document.getElementById('productList');
const categoryFilter = document.getElementById('categoryFilter');
const sortOrder = document.getElementById('sortOrder');

categoryFilter.addEventListener('change', applyFiltersAndSorting);
sortOrder.addEventListener('change', applyFiltersAndSorting);

function createProductCard(product) {
    return `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <p class="rating">${'★'.repeat(Math.floor(product.rating))} (${product.rating})</p>
            <p style="font-size:0.8em; color:#888;">Category: ${product.category}</p>
        </div>
    `;
}

function renderProducts(products) {
    productListEl.innerHTML = products.map(createProductCard).join('');
}

function applyFiltersAndSorting() {
    let products = [...PRODUCTS_DATA];
    const category = categoryFilter.value;
    const sort = sortOrder.value;

    // 1. FILTERING
    if (category !== 'all') {
        products = products.filter(p => p.category === category);
    }

    // 2. SORTING
    if (sort === 'priceAsc') {
        products.sort((a, b) => a.price - b.price);
    } else if (sort === 'priceDesc') {
        products.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
        products.sort((a, b) => b.rating - a.rating);
    }

    currentProducts = products;
    renderProducts(currentProducts);
}


// =======================================================
// --- INITIALIZATION ---
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
    updateWelcomeMessage(); // Initialize the professional bio
    renderTasks();          // Load and display tasks from Local Storage
    applyFiltersAndSorting();// Load products with default sorting
});