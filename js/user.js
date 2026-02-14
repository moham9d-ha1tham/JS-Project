class User {
  static logout() {
    if (!localStorage.getItem("currentUser")) {
      return alert("No user is logged in");
    }

    localStorage.setItem("currentUser", null);
    return alert("Logout successful");
  }
}

let currentUser = null;
const newUser = document.querySelector(".newUser");
const userDetails = document.querySelector(".userDetails");
const loginNav = document.querySelector(".loginNav");
const registerNav = document.querySelector(".registerNav");
const logout = document.querySelector(".logout");

function setNewUser() {
  if (
    localStorage.getItem("currentUser") != "null" &&
    localStorage.getItem("currentUser")
  ) {
    newUser.innerHTML = JSON.parse(
      localStorage.getItem("currentUser"),
    ).username;
    userDetails.style = "display:flex !important";
    loginNav.style = "display:none";
    registerNav.style = "display:none";
  }
}

function loginAndRegisterNav() {
  registerNav.addEventListener("click", (e) => {
    e.preventDefault();
    window.location = "register.html";
  });
  loginNav.addEventListener("click", (e) => {
    e.preventDefault();
    window.location = "login.html";
  });
}
logout.addEventListener("click", (e) => {
  e.preventDefault();
  User.logout();
  localStorage.removeItem("cart");
  localStorage.removeItem("favourites");
  userDetails.style = "display:none";
  loginNav.style = "display: block";
  registerNav.style = "display: block";
});
setNewUser();
loginAndRegisterNav();
