setInterval(() => {
    document.getElementById("time").innerHTML = new Date().toLocaleString()
}, 1000)







    function validateForm() {
    let name = document.forms["myForm"]["name"].value;
    let email = document.forms["myForm"]["email"].value;
    let phone = document.forms["myForm"]["phone"].value;

    let emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    let phoneRegex = /^\d{10}$/;

    if (name.trim() === "") {
        alert("Name must be filled out");
        return false;
    }
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address");
        return false;
    }
    if (!phoneRegex.test(phone)) {
        alert("Phone number must be 10 digits");
        return false;
    }
    if (!addressRegex.test(address)) {
        alert("Address must be filled out");
        return false;
    }
    if (!messageRegex.test(message)) {
        alert("Message must be filled out");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}

