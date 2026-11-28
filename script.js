const form = document.getElementById("regForm");
const fullNameInput = document.getElementById("fullName");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const termsInput = document.getElementById("terms");
const errorMsg = document.getElementById("errorMsg");
const resultBox = document.getElementById("resultBox");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const fullName = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;
  const gender = document.querySelector('input[name="gender"]:checked');

  if (!fullName || !email || !password || !confirmPassword) {
    errorMsg.textContent = "Please fill in all fields.";
    return;
  }

  if (!emailPattern.test(email)) {
    errorMsg.textContent = "Please enter a valid email address.";
    return;
  }

  if (password.length < 8) {
    errorMsg.textContent = "Password must be at least 8 characters.";
    return;
  }

  if (password !== confirmPassword) {
    errorMsg.textContent = "Passwords do not match.";
    return;
  }
  if (!gender) {
    errorMsg.textContent = "Please select a gender.";
    return;
  }

  if (!termsInput.checked) {
    errorMsg.textContent = "Please accept the terms and conditions.";
    return;
  }

  errorMsg.textContent = "";
  form.style.display = "none";

  const welcomeCard = document.createElement("div");
  welcomeCard.className = "welcome-card";

  const heading = document.createElement("h3");
  heading.textContent = "Welcome, " + fullName + "!";

  const userDetails = document.createElement("p");
  userDetails.textContent = "Email: " + email + " | Gender: " + gender.value;

  welcomeCard.appendChild(heading);
  welcomeCard.appendChild(userDetails);
  resultBox.appendChild(welcomeCard);
});