const form = document.getElementById("LoginForm");
const message = document.getElementById("message");

//Daftar Akun / contoh (demo)
const user = [
    { username: 'admin', password: '1234' },
    { username: 'user', password: '1234' }
];

//Event saat form disubmit
form.addEventListener("submit", function(event) {
    event.preventDefault(); //Supaya tidak reload

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        message.textContent = "Username dan password harus diisi!";
        return;
    }

    const validUser = user.find(
        u => u.username === username && u.password === password
    );

    if (validUser) {
        localStorage.setItem("loggedUser", username);
        window.location.href = "calc.html";
    } else {
        message.textContent = "Username atau password salah!";
    }
});
