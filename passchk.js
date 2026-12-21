// Select the button element
const checkBtn = document.getElementById("checkBtn");

// Add click event listener to the Check Strength button
checkBtn.addEventListener("click", function () {
// 1. Read input values
const studentName = document.getElementById("studentName").value.trim();
const password = document.getElementById("passwordInput").value;
const resultMessage = document.getElementById("resultMessage");

// 2. Empty check
if (studentName === "" || password === "") {
    resultMessage.textContent = "Please enter both your name and a password.";
    resultMessage.style.color = "red";
}
// 3. Weak password check (less than 8 characters)
else if (password.length < 8) {
    resultMessage.textContent = "Weak Password: Use at least 8 characters.";
    resultMessage.style.color = "orange";
}
// 4. Strong password check (8 or more characters)
else {
    resultMessage.textContent = "Strong Password! Good job, " + studentName + ".";
    resultMessage.style.color = "green";
}


});
