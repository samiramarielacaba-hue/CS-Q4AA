function validateForm() {

    // CLEAR   ERRORS 
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("topicError").innerHTML = "";
    document.getElementById("interestError").innerHTML = "";
    document.getElementById("freqError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

    //INFO

    let name = document.getElementById("fullname").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "At least 2 characters.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Required.";
        isValid = false;
    }

    let sex = document.getElementsByName("sex");
    let sexChecked = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexChecked = true;
        }
    }
    if (!sexChecked) {
        document.getElementById("sexError").innerHTML = "Select one.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Invalid email.";
        isValid = false;
    }

    // ACCOUNT

    let username = document.getElementById("username").value;
    let pattern = /^[a-zA-Z0-9]+$/;

    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML = "8–20 characters.";
        isValid = false;
    } else if (!pattern.test(username)) {
        document.getElementById("userError").innerHTML = "Letters & numbers only.";
        isValid = false;
    }

    let password = document.getElementById("password").value;

    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "At least 10 chars.";
        isValid = false;
    }
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML += " Need uppercase.";
        isValid = false;
    }
    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML += " Need lowercase.";
        isValid = false;
    }
    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML += " Need number.";
        isValid = false;
    }

    let confirm = document.getElementById("confirm").value;
    if (confirm !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    // TOPIC

    let topic = document.getElementById("topic").value;
    if (topic === "") {
        document.getElementById("topicError").innerHTML = "Choose one.";
        isValid = false;
    }

    let interests = document.getElementsByName("interest");
    let checked = false;
    for (let i = 0; i < interests.length; i++) {
        if (interests[i].checked) {
            checked = true;
        }
    }
    if (!checked) {
        document.getElementById("interestError").innerHTML = "Select at least one.";
        isValid = false;
    }

    let freq = document.getElementsByName("freq");
    let freqChecked = false;
    for (let i = 0; i < freq.length; i++) {
        if (freq[i].checked) {
            freqChecked = true;
        }
    }
    if (!freqChecked) {
        document.getElementById("freqError").innerHTML = "Select one.";
        isValid = false;
    }

    // SUCCESS
    if (isValid) {
        document.getElementById("successMsg").innerHTML = "Signup successful!";
    }

    return isValid;
}