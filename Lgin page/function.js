const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});
document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('loginUsername').value;
  const password = document.getElementById('loginPassword').value;

  // Retrieve user data from local storage
  const users = JSON.parse(localStorage.getItem('users')) || [];

  // Check if user exists and password matches
  const user = users.find(user => user.username === username && user.password === password);
  if (user) {
    alert('Login successful!');
    // console.log( "s",window.location.href="/main/index.html")
    // debugger
    window.location.href="/main/index.html";
    

    // You can redirect to another page or perform other actions upon successful login
  } else {
    alert('Invalid username or password!');
  }
});

// Function to handle registration
document.getElementById('registerForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const username = document.getElementById('registerUsername').value;
  const password = document.getElementById('registerPassword').value;

  // Retrieve user data from local storage
  const users = JSON.parse(localStorage.getItem('users')) || [];

  // Check if user already exists
  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    alert('User already exists!');

  } else {
    // Add new user to the array and store it in local storage
    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful!');
   
    // You can redirect to another page or perform other actions upon successful registration
  }
});