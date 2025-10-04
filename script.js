// ===== HAMBURGER MENU TOGGLE =====
function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.classList.toggle("show");
}

// ===== BOOKING FORM SUBMIT =====
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("submit", function(e){
  e.preventDefault();
  alert("Thank you! Your booking has been submitted.");
  bookingForm.reset();
});



