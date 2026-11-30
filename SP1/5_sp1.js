
document.getElementById("admissionForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    // Getting form values

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let dob = document.getElementById("dob").value;
    let address = document.getElementById("address").value.trim();
    let board = document.getElementById("board").value.trim();
    let year = Number(document.getElementById("year").value);
    let percentage = Number(document.getElementById("percentage").value);

    let message = document.getElementById("message");

    // Regular Expressions

    let namePattern = /^[A-Za-z ]{2,50}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobilePattern = /^[6-9][0-9]{9}$/;

    // Name Validation

    if (!namePattern.test(name)) {
        message.innerHTML = "Enter a valid student name.";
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
        message.innerHTML = "Please select your gender.";
        return;
    }

    // Date of Birth Validation

    if (dob > "2008-11-23") {
        message.innerHTML = "Enter a valid date of birth.";
        return;
    }

    // Address Validation

    if (address.length < 5) {
        message.innerHTML = "Enter a valid address.";
        return;
    }

    // Qualification Validation

    if (document.getElementById("qualification").value == "") {
        message.innerHTML = "Please select your qualification.";
        return;
    }

    // Board Validation

    if (board.length < 2) {
        message.innerHTML = "Enter a valid board or university name.";
        return;
    }

    // Passing Year Validation

    if (year < 2000 || year > 2026) {
        message.innerHTML = "Enter a valid passing year.";
        return;
    }

    // Percentage Validation

    if (percentage < 0 || percentage > 100) {
        message.innerHTML = "Percentage must be between 0 and 100.";
        return;
    }

    // Course Validation

    if (document.getElementById("course").value == "") {
        message.innerHTML = "Please select a course.";
        return;
    }

    // Marksheet Validation

    let file = document.getElementById("marksheet").files[0];

    if (!file) {
        message.innerHTML = "Please upload your marksheet.";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        message.innerHTML = "Marksheet size must be below 5 MB.";
        return;
    }

    // Terms and Conditions

    if (!document.getElementById("terms").checked) {
        message.innerHTML = "Please accept the terms and conditions.";
        return;
    }

    // Successful Submission

    message.style.color = "green";
    message.innerHTML = "Admission form submitted successfully!";

    document.getElementById("admissionForm").reset();

});
