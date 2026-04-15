class User {
  constructor(username, email, password) {
    this.username = username;
    this.email = email;
    this.password = password;
  }
  static login(identifier, password) {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (user) =>
        (user.username === identifier && user.password === password) ||
        (user.email === identifier && user.password === password),
    );
    if (!user) {
      return alert("Invalid email or password");
    }
    checkLogin = true;
    currentUser = user;
    return user;
  }
}

const form = document.querySelector(".form .container .row");
const loginForm = document.querySelector(".loginForm");

const reRegister = document.querySelector(".reRegister");
const loginEmail = document.querySelector("#loginEmail");
const loginPassword = document.querySelector("#loginPassword");

let checkLogin = false;
let currentUser = null;

function login() {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    User.login(loginEmail.value, loginPassword.value);
    if (checkLogin === true) {
      alert("Login successful");
      loginEmail.value = "";
      loginPassword.value = "";
      checkLogin = false;
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      localStorage.removeItem("finishRegister");
      window.location.href = "index.html";
    }
  });
  reRegister.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "register.html";
  });
}
document.querySelector("#loginPasswordShow").addEventListener("click", () => {
  if (loginPassword.type == "password") {
    loginPassword.type = "text";
    document.querySelector("#loginPasswordShow").innerHTML =
      `<i class="fa-solid fa-eye"></i>`;
  } else {
    loginPassword.type = "password";
    document.querySelector("#loginPasswordShow").innerHTML =
      `<i class="fa-solid fa-eye-slash"></i>`;
  }
});
login();
