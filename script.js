function register() {
        let username = document.getElementById('username').value.trim();
        let password = document.getElementById('password').value.trim();
        let message = document.getElementById('message');

        if(username === "" || password === "") {
            message.textContent = "Please enter username and password!";
            return;
        }

        // Check if user already exists
        if(localStorage.getItem(username)) {
            message.textContent = "Username already exists!";
        } else {
            localStorage.setItem(username, password);
            message.style.color = "green";
            message.textContent = "Registration successful! You can login now.";
        }
    }

    // Login existing user
    function login() {
        let username = document.getElementById('username').value.trim();
        let password = document.getElementById('password').value.trim();
        let message = document.getElementById('message');

        if(username === "" || password === "") {
            message.style.color = "red";
            message.textContent = "Please enter username and password!";
            return;
        }

        let storedPassword = localStorage.getItem(username);
        if(storedPassword === null) {
            message.style.color = "red";
            message.textContent = "Username does not exist. Please register!";
        } else if(storedPassword === password) {
            // Successful login
            document.getElementById('auth-container').style.display = "none";
            document.getElementById('secure-page').style.display = "block";
        } else {
            message.style.color = "red";
            message.textContent = "Incorrect password!";
        }
    }

    // Logout
    function logout() {
        document.getElementById('secure-page').style.display = "none";
        document.getElementById('auth-container').style.display = "block";
        document.getElementById('username').value = "";
        document.getElementById('password').value = "";
        document.getElementById('message').textContent = "";
    }