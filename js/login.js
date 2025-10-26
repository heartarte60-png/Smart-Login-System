let nameInput = document.getElementById("userName");
let emailInput = document.getElementById("userEmail");
let passInput = document.getElementById("userPassword");
let msg = document.getElementById("msg");
let registerBtn = document.getElementById("registerBtn");

let users = JSON.parse(localStorage.getItem("users")) || [];

registerBtn.addEventListener("click", function () {
  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let password = passInput.value.trim();

  if (!name || !email || !password) {
    msg.textContent = "All fields are required!";
    return;
  }

  if (!/^[a-zA-Z ]+$/.test(name)) {
    msg.textContent = "Name must contain letters only!";
    return;
  }

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    msg.textContent = "Invalid email address!";
    return;
  }

  let userExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
  if (userExists) {
    msg.textContent = "Email already registered!";
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  msg.textContent = "Success! Redirecting...";
  msg.classList.replace("text-danger", "text-success");

  setTimeout(() => {
    window.location.href = "login.html";
},1000);
});