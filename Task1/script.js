// 1. Get a reference to the button element using its ID
const button = document.getElementById('alertButton');

// 2. Define the function that will run when the button is clicked
function showAlert() {
    // The alert() function displays a pop-up message in the browser
    alert('Congratulations! You successfully implemented basic JavaScript interactivity for Task 1.');
}

// 3. Attach the function to the button's 'click' event
button.addEventListener('click', showAlert);

// Optional: You can also change the image source on button click!
// const image = document.getElementById('myImage');
// image.src = 'https://picsum.photos/300/300';