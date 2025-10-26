let userNameDisplay = document.getElementById("userNameDisplay");
let logoutBtn = document.getElementById("logoutBtn");

let userName = localStorage.getItem("loggedUser");

if (!userName) {
  window.location.href = "login.html";
} else {
  userNameDisplay.textContent = userName;
}

logoutBtn.addEventListener("click", function () {
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
});