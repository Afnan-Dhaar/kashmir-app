let calculatorActive = false;

// ==================== SPLASH SCREEN ====================
const words = ["WELCOME", "TO", "KASHUR", "APPLICATION","10","MINI","APPLICATIONS"];
let index = 0;
const typeBox = document.getElementById("typewriter");

function showWords() {
    if (index < words.length) {
        typeBox.innerText = words[index];
        index++;
        setTimeout(showWords, 800); 
    } else {
        setTimeout(() => {
            document.getElementById("splash").classList.add("fade-out");
            
            setTimeout(() => {
                document.getElementById("splash").style.display = "none";
                document.getElementById("auth-box").classList.remove("hidden");
            }, 1200);
        }, 500);
    }
}

showWords();

// ==================== AUTHENTICATION ====================
let users = JSON.parse(localStorage.getItem("users")) || [];

// SHOW SIGNUP
function showSignup() {
    document.getElementById("auth-title").innerText = "Signup";
    document.getElementById("submit-btn").innerText = "Create Account";

    document.getElementById("username").classList.remove("hidden"); // show username

    document.getElementById("auth-options").classList.add("hidden");
    document.getElementById("auth-form").classList.remove("hidden");

    window.authMode = "signup";
}

// SHOW LOGIN
function showLogin() {
    document.getElementById("auth-title").innerText = "Login";
    document.getElementById("submit-btn").innerText = "Login";

    document.getElementById("username").classList.add("hidden"); // hide username

    document.getElementById("auth-options").classList.add("hidden");
    document.getElementById("auth-form").classList.remove("hidden");

    window.authMode = "login";
}


// HANDLE SUBMIT
function handleSubmit(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    error.textContent = "";

    if (window.authMode === "signup") {
        // check duplicate email
        const exists = users.find(u => u.email === email);
        if (exists) {
            error.textContent = "Account already exists!";
            return;
        }

        // save new user
        users.push({ username, email, password });
        localStorage.setItem("users", JSON.stringify(users));

        loadHome(username);
    }

    else if (window.authMode === "login") {
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            error.textContent = "Invalid email or password!";
            return;
        }

        loadHome(user.username);
    }
}


// LOAD HOME PAGE
function loadHome(username) {

    
    document.querySelectorAll(".app-screen").forEach(app =>
        app.classList.add("hidden")
    );
    calculatorActive = false;

    document.getElementById("auth-box").classList.add("hidden");
    document.getElementById("home-screen").classList.remove("hidden");

    document.getElementById("welcome-user").innerText = "Welcome " + username;

    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("username").value = "";
}



// LOGOUT
function logout() {
    const c = confirm("Are you sure you want to logout?");
    if (!c) return;

    document.getElementById("home-screen").classList.add("hidden");

    document.querySelectorAll(".app-screen").forEach(app =>
        app.classList.add("hidden")
    );

    calculatorActive = false;

    document.getElementById("auth-box").classList.remove("hidden");

    document.getElementById("auth-options").classList.remove("hidden");
    document.getElementById("auth-form").classList.add("hidden");

    document.getElementById("error").textContent = "";

    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("username").value = "";
}


// ==================== DASHBOARD NAVIGATION ====================
function toggleClockDropdown() {
    document.getElementById("clock-dropdown").classList.toggle("hidden");
}

function showApp(appId) {
    // Hide all apps
    document.querySelectorAll(".app-screen").forEach(app => app.classList.add("hidden"));
    
    // Show selected app
    document.getElementById(appId).classList.remove("hidden");

    
    calculatorActive = false;

    
    if (appId === "calculator") {
        calculatorActive = true;
    }

    // App-specific initial functions
    if (appId === "digital-clock") {
        startDigitalClock();
    }
    if (appId === "analog-clock") {
        startAnalogClock();
    }
    if (appId === "weather") {
        loadMyLocationWeather();
    }
    if (appId === "todo") {
        loadTodos();
    }
    if (appId === "notes") {
        loadNotes();
    }
    if (appId === "password-manager") {
        loadPasswords();
    }
    if (appId === "calendar") {
        loadCalendar(currentMonth, currentYear);
    }
}




















