function adminLogin() {

    let username = prompt("Enter Admin Username:");

    let password = prompt("Enter Admin Password:");

    if (username === "admin" && password === "1234") {

        alert("Welcome, Admin!");

    } else {

        alert("Incorrect username or password.");

    }
}