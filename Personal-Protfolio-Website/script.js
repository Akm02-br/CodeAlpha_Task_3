
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Thank you! Your message has been sent.");
});

document.getElementById("darkModeToggle").addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

