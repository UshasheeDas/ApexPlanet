// --- STEP 2: Form Validation Logic ---
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

// --- New Welcome Message Logic ---

function updateWelcomeMessage() {
    const messageElement = document.getElementById('greetingMessage');
    const now = new Date();
    const hour = now.getHours();
    let greeting = 'Welcome!';

    if (hour < 12) {
        greeting = 'Good Morning! Let\'s build something great.';
    } else if (hour < 18) {
        greeting = 'Good Afternoon! Keep up the excellent work.';
    } else {
        greeting = 'Good Evening! Time to review your progress.';
    }

    // Display the greeting message along with the current time
    messageElement.innerHTML = `${greeting}<br><br>Current Time: ${now.toLocaleTimeString()}`;
}

// Call the function when the page loads
updateWelcomeMessage();

form.addEventListener('submit', function(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Run all validation checks
    if (validateForm()) {
        // If validation passes, you would typically send data to a server here
        alert('Form submitted successfully! (No actual server submission was made)');
        form.reset(); // Clear the form
    }
});

function validateForm() {
    let isValid = true;
    
    // Clear previous errors
    clearErrors();

    // 1. Name validation (required)
    if (nameInput.value.trim() === '') {
        displayError('nameError', 'Full Name is required.');
        isValid = false;
    }

    // 2. Email validation (required and format)
    if (emailInput.value.trim() === '') {
        displayError('emailError', 'Email Address is required.');
        isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        displayError('emailError', 'Please enter a valid email format (e.g., user@example.com).');
        isValid = false;
    }

    // 3. Message validation (required)
    if (messageInput.value.trim() === '') {
        displayError('messageError', 'Message is required.');
        isValid = false;
    }

    return isValid;
}

function displayError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    // Add 'invalid' class to the input field for visual styling
    const inputElement = errorElement.previousElementSibling;
    inputElement.classList.add('invalid');
}

function clearErrors() {
    // Clear all error messages
    document.querySelectorAll('.error-text').forEach(el => el.textContent = '');
    // Remove 'invalid' class from all inputs
    document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(el => {
        el.classList.remove('invalid');
    });
}

function isValidEmail(email) {
    // Basic regex for email format
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}


// --- STEP 4: Dynamic To-Do List (DOM Manipulation) ---

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(event) {
    // Add task on 'Enter' key press
    if (event.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Please enter a task.');
        return;
    }

    // 1. Create the new list item element
    const listItem = document.createElement('li');
    
    // 2. Set its content (the task text)
    listItem.textContent = taskText;

    // 3. Create the remove button
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';

    // 4. Add the click event listener to the remove button
    removeBtn.addEventListener('click', function() {
        // 'this' refers to the button element
        // parentElement of button is the 'li'
        // remove() method removes the element from the DOM
        listItem.remove(); 
    });

    // 5. Append the button to the list item
    listItem.appendChild(removeBtn);

    // 6. Append the list item to the main list (DOM manipulation)
    taskList.appendChild(listItem);

    // Clear the input field
    taskInput.value = '';
}