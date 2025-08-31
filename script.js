// Form submission (dummy action)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for contacting me, " + document.getElementById("name").value + "!");
  this.reset();
});
