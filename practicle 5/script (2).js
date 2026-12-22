const button = document.getElementById("hello");
const message = document.getElementById("message");

// Show a message when the button is clicked
button.addEventListener("click", function () {
  message.textContent = "Hello! Thanks for visiting my portfolio.";
});
