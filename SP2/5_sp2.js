
document.getElementById("employeeForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    // Getting form values

    let empid = document.getElementById("empid").value.trim();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let salary = Number(document.getElementById("salary").value);
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    // Regular Expressions

    let idPattern = /^EMP[0-9]{3,7}$/;
    let namePattern = /^[A-Za-z ]{2,50}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobilePattern = /^[6-9][0-9]{9}$/;
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$!%*?&]).{8,}$/;

    // Employee ID Validation

    if (!idPattern.test(empid)) {
        message.innerHTML = "Enter valid Employee ID (Example: EMP101).";
        return;
    }

    // Name Validation

    if (!namePattern.test(name)) {
        message.innerHTML = "Enter a valid employee name.";
        return;
    }

    // Email Validation

    if (!emailPattern.test(email)) {
        message.innerHTML = "Enter a valid email address.";
        return;
    }

    // Mobile Validation

    if (!mobilePattern.test(mobile)) {
        message.innerHTML = "Enter a valid 10 digit mobile number.";
        return;
    }

    // Department Validation

    if (document.getElementById("department").value == "") {
        message.innerHTML = "Please select a department.";
        return;
    }

    // Joining Date Validation

    let date = document.getElementById("date").value;

    if (date == "") {
        message.innerHTML = "Please select joining date.";
        return;
    }

    // Salary Validation

    if (salary <= 0 || salary > 10000000) {
        message.innerHTML = "Enter a valid salary.";
        return;
    }

    // Password Validation

    if (!passwordPattern.test(password)) {
        message.innerHTML = "Password must contain 8 characters, uppercase, lowercase, number and special character.";
        return;
    }

    // Confirm Password Validation

    if (password !== confirmPassword) {
        message.innerHTML = "Passwords do not match.";
        return;
    }

    // Terms Validation

    if (!document.getElementById("terms").checked) {
        message.innerHTML = "Please accept terms and conditions.";
        return;
    }

    // Successful Registration

    message.style.color = "green";
    message.innerHTML = "Employee registered successfully!";

    document.getElementById("employeeForm").reset();

});
