let customers = [];

function addCustomer() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let status = document.getElementById("status").value;

    if (name === "" || email === "" || phone === "") {
        alert("Please fill all fields!");
        return;
    }

    customers.push({
        name,
        email,
        phone,
        status
    });

    display