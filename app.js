function showSignup() {
  document.getElementById("signupPage").classList.remove("hidden");
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("dashboard").classList.add("hidden");
}

function showLogin() {
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("loginPage").classList.remove("hidden");
  document.getElementById("dashboard").classList.add("hidden");
}

function signup() {
  let name = document.getElementById("su_name").value;
  let email = document.getElementById("su_email").value;
  let pass = document.getElementById("su_pass").value;

  if (!name || !email || !pass) {
    Swal.fire("Error", "Please fill all fields.", "error");
    return;
  }

  let user = { name, email, pass };
  localStorage.setItem("user", JSON.stringify(user));

  Swal.fire("Success", "Account Created!", "success");
  showLogin();
}

function login() {
  let email = document.getElementById("lo_email").value;
  let pass = document.getElementById("lo_pass").value;

  let user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    Swal.fire("Error", "No account found!", "error");
    return;
  }

  if (email === user.email && pass === user.pass) {
    Swal.fire("Success", "Login Successful!", "success");
    document.getElementById("welcomeText").innerText = `Welcome, ${user.name}!`;
    showDashboard();
  } else {
    Swal.fire("Error", "Incorrect Email or Password!", "error");
  }
}

function showDashboard() {
  document.getElementById("signupPage").classList.add("hidden");
  document.getElementById("loginPage").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}

function logout() {
  Swal.fire("Logged Out!", "You have been logged out.", "info");
  showLogin();
}
