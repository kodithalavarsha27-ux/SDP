// ADMIN PAGE JS

function addService() {
    let name = document.getElementById("serviceName").value;
    let status = document.getElementById("serviceStatus").value;
    let desc = document.getElementById("serviceDesc").value;

    if (!name || !status || !desc) {
        document.getElementById("adminMsg").innerText = "All fields are required!";
        return;
    }

    let services = JSON.parse(localStorage.getItem("services")) || [];

    services.push({
        name: name,
        status: status,
        desc: desc
    });

    localStorage.setItem("services", JSON.stringify(services));

    document.getElementById("adminMsg").innerText = "Service added successfully!";

    document.getElementById("serviceName").value = "";
    document.getElementById("serviceStatus").value = "";
    document.getElementById("serviceDesc").value = "";
}
