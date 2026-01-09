function loadPasswords() {
    const list = document.getElementById("pm-list");
    list.innerHTML = "";

    const passwords = JSON.parse(localStorage.getItem("passwords")) || [];

    passwords.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "pm-item";

        div.innerHTML = `
            <strong>${item.site}</strong>
            <div>Username: ${item.username}</div>
            <div>
                Password: 
                <input type="password" value="${item.password}" id="pm-pass-${index}" readonly>
            </div>

            <div class="pm-actions">
                <button onclick="togglePassword(${index})">Show</button>
                <button onclick="copyPassword(${index})">Copy</button>
                <button onclick="deletePassword(${index})">Delete</button>
            </div>
        `;

        list.appendChild(div);
    });
}

function addPassword() {
    const site = document.getElementById("pm-site").value;
    const username = document.getElementById("pm-username").value;
    const password = document.getElementById("pm-password").value;

    if (!site || !username || !password) {
        alert("Please fill all fields.");
        return;
    }

    const passwords = JSON.parse(localStorage.getItem("passwords")) || [];

    passwords.push({ site, username, password });

    localStorage.setItem("passwords", JSON.stringify(passwords));

    document.getElementById("pm-site").value = "";
    document.getElementById("pm-username").value = "";
    document.getElementById("pm-password").value = "";

    loadPasswords();
}

function togglePassword(index) {
    const passInput = document.getElementById(`pm-pass-${index}`);
    passInput.type = passInput.type === "password" ? "text" : "password";
}

function copyPassword(index) {
    const passInput = document.getElementById(`pm-pass-${index}`);
    passInput.type = "text";
    passInput.select();
    document.execCommand("copy");
    passInput.type = "password";
    alert("Password Copied!");
}

function deletePassword(index) {
    const passwords = JSON.parse(localStorage.getItem("passwords")) || [];
    passwords.splice(index, 1);
    localStorage.setItem("passwords", JSON.stringify(passwords));
    loadPasswords();
}
