
document.getElementById("patientForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let dob = document.getElementById("dob").value;
    let appointment = document.getElementById("appointment").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let address = document.getElementById("address").value.trim();

    let message = document.getElementById("message");

    // Regular Expressions

    let namePattern = /^[A-Za-z ]{2,50}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobilePattern = /^[6-9][0-9]{9}$/;
    let passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@#$!%*?&]).{8,}$/;

    // Name Validation

    if (!namePattern.test(name)) {
        message.innerHTML = "Enter a valid name.";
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

    // Gender Validation

    if (!document.querySelector('input[name="gender"]:checked')) {
        message.innerHTML = "Please select gender.";
        return;
    }

    // Date Validation

    if (dob >= "2026-11-23" || dob < "1900-01-01") {
        message.innerHTML = "Enter a valid date of birth.";
        return;
    }

    if (appointment < "2026-11-23") {
        message.innerHTML = "Appointment date cannot be in the past.";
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

    // Address Validation

    if (address.length < 5) {
        message.innerHTML = "Enter a valid address.";
        return;
    }

    // Terms Validation

    if (!document.getElementById("terms").checked) {
        message.innerHTML = "Please accept terms and conditions.";
        return;
    }

    // File Size Validation

    let file = document.getElementById("report").files[0];

    if (file && file.size > 5 * 1024 * 1024) {
        message.innerHTML = "File size must be below 5 MB.";
        return;
    }

    // Successful Registration

    message.style.color = "green";
    message.innerHTML = "Patient registered successfully!";

    document.getElementById("patientForm").reset();

});
