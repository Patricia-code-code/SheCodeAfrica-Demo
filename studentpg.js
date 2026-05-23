function register() {
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    localStorage.setItem("user", JSON.stringify({ email, password }));
    alert("Registered successfully!");
    window.location.href = "index.html";
}

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {
        localStorage.setItem("loggedIn", true);
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid login");
    }
}