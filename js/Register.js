let emailInput = document.getElementById("loginEmail");
let passInput = document.getElementById("loginPassword");
let loginBtn = document.getElementById("loginBtn");
let loginMsg = document.getElementById("loginMsg");

let users = JSON.parse(localStorage.getItem("users")) || [];

loginBtn.addEventListener("click", function () {
  let email = emailInput.value.trim();
  let password = passInput.value.trim();

  if (!email || !password) {
    loginMsg.textContent = "All fields are required!";
    return;
  }

  let user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (user) {
    localStorage.setItem("loggedUser", user.name);
    window.location.href = "home.html";
  } else {
    loginMsg.textContent = "Incorrect email or password!";
  }
});