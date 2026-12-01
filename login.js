function login(username, password) {
    if (username === "admin" && password === "1234") {
        return "Login successful";
    }

    return "Invalid login details";
}

console.log(login("admin", "1234"));