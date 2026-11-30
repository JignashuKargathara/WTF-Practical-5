
document.getElementById("eventForm").addEventListener("submit",
function(event) {

    event.preventDefault();

    // Getting form values

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let age = Number(document.getElementById("age").value);
    let date = document.getElementById("date").value;
    let tickets = Number(document.getElementById("tickets").value);
    let transaction = document.getElementById("transaction").value.trim();

    let message = document.getElementById("message");

    // Regular Expressions

    let namePattern = /^[A-Za-z ]{2,50}$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let mobilePattern = /^[6-9][0-9]{9}$/;
    let transactionPattern = /^[A-Za-z0-9]{6,20}$/;

    // Name Validation

    if (!namePattern.test(name)) {
        message.innerHTML = "Enter a valid participant name.";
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

    // Age Validation

    if (age < 16 || age > 100) {
        message.innerHTML = "Age must be between 16 and 100.";
        return;
    }

    // Gender Validation

    if (!document.querySelector('input[name="gender"]:checked')) {
        message.innerHTML = "Please select your gender.";
        return;
    }

    // Event Validation

    if (document.getElementById("event").value == "") {
        message.innerHTML = "Please select an event.";
        return;
    }

    // Date Validation

    if (date < "2026-11-23") {
        message.innerHTML = "Please select a valid event date.";
        return;
    }

    // Ticket Validation

    if (tickets < 1 || tickets > 5) {
        message.innerHTML = "You can book 1 to 5 tickets only.";
        return;
    }

    // Payment Method Validation

    if (document.getElementById("payment").value == "") {
        message.innerHTML = "Please select a payment method.";
        return;
    }

    // Transaction ID Validation

    if (!transactionPattern.test(transaction)) {
        message.innerHTML = "Enter a valid transaction ID.";
        return;
    }

    // Terms Validation

    if (!document.getElementById("terms").checked) {
        message.innerHTML = "Please accept terms and conditions.";
        return;
    }

    // Successful Registration

    message.style.color = "green";
    message.innerHTML = "Event registration successful! Confirmation sent.";

    document.getElementById("eventForm").reset();

});
