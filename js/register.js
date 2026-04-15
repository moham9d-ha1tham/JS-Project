class User {
  static numOfUsers = 0;
  constructor(firstName, lastName, username, email, password, confirmPassword) {
    this.id = ++User.numOfUsers;
    this.firstName = firstName;
    this.lastName = lastName;
    this.username = username;
    this.email = email;
    this.password = password;
    this.confirmPassword = confirmPassword;
  }
  register() {
    if (this.password.length < 8) {
      return alert("password must be 8 character or more");
    }
    if (this.password !== this.confirmPassword) {
      return alert("Passwords not match");
    }
    const usersFromStorage = JSON.parse(localStorage.getItem("users")) || [];
    const usernameExists = usersFromStorage.some(
      (user) => user.username === this.username,
    );
    const userEmailExists = usersFromStorage.some(
      (user) => user.email === this.email,
    );
    if (usernameExists) {
      return alert("Username already exists");
    }
    if (userEmailExists) {
      return alert("Email already exists");
    }
    users.push(this);
    checkRegister = true;
  }
}

// //////////////////////////////
const form = document.querySelector(".form .container .row");
const registerForm = document.querySelector(".registerForm");
const reLogin = document.querySelector(".reLogin");
const registerFirstName = document.querySelector("#registerFirstName");
const registerLastName = document.querySelector("#registerLastName");
const registerUserName = document.querySelector("#registerUserName");
const registerEmail = document.querySelector("#registerEmail");
const registerPassword = document.querySelector("#registerPassword");
const registerConfirmPassword = document.querySelector(
  "#registerConfirmPassword",
);

let checkRegister = false;

let users = localStorage.getItem("users")
  ? JSON.parse(localStorage.getItem("users"))
  : [];

// //////////////////////////////

function registration() {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = new User(
      registerFirstName.value,
      registerLastName.value,
      registerUserName.value,
      registerEmail.value,
      registerPassword.value,
      registerConfirmPassword.value,
    );
    user.register();
    if (checkRegister === true) {
      alert("Register successfully");
      registerFirstName.value = "";
      registerLastName.value = "";
      registerUserName.value = "";
      registerEmail.value = "";
      registerPassword.value = "";
      registerConfirmPassword.value = "";
      localStorage.setItem("users", JSON.stringify(users));
      checkRegister = false;
      window.location.href = "login.html";
    }
  });
  reLogin.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "login.html";
  });
}
document
  .querySelector("#registerPasswordShow")
  .addEventListener("click", () => {
    if (registerPassword.type == "password") {
      registerPassword.type = "text";
      document.querySelector("#registerPasswordShow").innerHTML =
        `<i class="fa-solid fa-eye"></i>`;
    } else {
      registerPassword.type = "password";
      document.querySelector("#registerPasswordShow").innerHTML =
        `<i class="fa-solid fa-eye-slash"></i>`;
    }
  });
document
  .querySelector("#registerConfirmPasswordShow")
  .addEventListener("click", () => {
    if (registerConfirmPassword.type == "password") {
      registerConfirmPassword.type = "text";
      document.querySelector("#registerConfirmPasswordShow").innerHTML =
        `<i class="fa-solid fa-eye"></i>`;
    } else {
      registerConfirmPassword.type = "password";
      document.querySelector("#registerConfirmPasswordShow").innerHTML =
        `<i class="fa-solid fa-eye-slash"></i>`;
    }
  });
registration();
