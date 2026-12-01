
// =====================================
// RBAC AUTHENTICATION SYSTEM
// =====================================

// DEFAULT ACCOUNTS
const defaultUsers = [
    {
        username: "admin",
        password: "admin123",
        role: "admin"
    },
    {
        username: "staff",
        password: "staff123",
        role: "staff"
    },
    {
        username: "user",
        password: "user123",
        role: "user"
    }
];

// INITIALIZE USER DATABASE
function getUsers() {
    const savedUsers = localStorage.getItem("rbacUsers");

    if (!savedUsers) {
        localStorage.setItem(
            "rbacUsers",
            JSON.stringify(defaultUsers)
        );

        return defaultUsers;
    }

    return JSON.parse(savedUsers);
}

let users = getUsers();

// SAVE USERS
function saveUsers() {
    localStorage.setItem(
        "rbacUsers",
        JSON.stringify(users)
    );
}

// GET CURRENT SESSION
function getCurrentUser() {
    const session = sessionStorage.getItem("currentUser");

    if (!session) return null;

    const username = session;
    return users.find(user => user.username === username) || null;
}

// =====================================
// LOGIN FUNCTION
// =====================================

function login(username, password) {

    users = getUsers();

    const account = users.find(user =>
        user.username === username &&
        user.password === password
    );

    if (!account) {
        return false;
    }

    // SAVE LOGIN SESSION
    sessionStorage.setItem(
        "currentUser",
        account.username
    );

    // REDIRECT BASED ON ROLE
    switch (account.role) {

        case "admin":
            window.location.href =
                "Dashboard/Admin-Dashboard.html";
            break;

        case "staff":
            window.location.href =
                "Dashboard/Staff-Dashboard.html";
            break;

        case "user":
            window.location.href =
                "Dashboard/User-Dashboard.html";
            break;

        default:
            sessionStorage.removeItem("currentUser");
            return false;
    }

    return true;
}

// =====================================
// LOGOUT FUNCTION
// =====================================

function logout() {

    sessionStorage.removeItem("currentUser");

    window.location.href = "../index.html";
}

// =====================================
// ROLE-BASED ACCESS CONTROL
// =====================================

function checkAccess(requiredRole) {

    const account = getCurrentUser();

    if (!account) {
        window.location.href = "../index.html";
        return false;
    }

    if (account.role !== requiredRole) {
        alert("Access Denied! Unauthorized role.");

        // Redirect to the correct dashboard
        switch (account.role) {

            case "admin":
                window.location.href =
                    "Admin-Dashboard.html";
                break;

            case "staff":
                window.location.href =
                    "Staff-Dashboard.html";
                break;

            case "user":
                window.location.href =
                    "User-Dashboard.html";
                break;
        }

        return false;
    }

    return true;
}

// =====================================
// ADD NEW USER (ADMIN FUNCTION)
// =====================================

function addUser(username, password, role) {

    users = getUsers();

    const current = getCurrentUser();

    if (!current || current.role !== "admin") {
        alert("Only administrators can add users.");
        return false;
    }

    if (!username || !password) {
        alert("Please complete all fields.");
        return false;
    }

    if (users.some(user =>
        user.username.toLowerCase() === username.toLowerCase()
    )) {
        alert("Username already exists!");
        return false;
    }

    if (!["admin", "staff", "user"].includes(role)) {
        alert("Invalid role!");
        return false;
    }

    users.push({
        username,
        password,
        role
    });

    saveUsers();

    return true;
}

// =====================================
// LOGIN FORM EVENT
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function(event) {

            event.preventDefault();

            const username =
                document.getElementById("username").value.trim();

            const password =
                document.getElementById("password").value;

            const message =
                document.getElementById("message");

            if (!login(username, password)) {
                message.textContent =
                    "Invalid username or password!";
            }
        });
    }

});
