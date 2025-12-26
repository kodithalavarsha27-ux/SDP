// USER PAGE JS

function loadServices() {
    let services = JSON.parse(localStorage.getItem("services")) || [];
    let output = "";

    if (services.length === 0) {
        document.getElementById("serviceList").innerHTML = "<p>No services available.</p>";
        return;
    }

    services.forEach(service => {
        output += `
            <div class="service-box">
                <h3>${service.name}</h3>
                <p><b>Status:</b> ${service.status}</p>
                <p>${service.desc}</p>
            </div>
        `;
    });

    document.getElementById("serviceList").innerHTML = output;
}

function reportIssue() {
    let issue = document.getElementById("issueText").value;

    if (!issue) {
        document.getElementById("issueMsg").innerText = "Please enter an issue!";
        return;
    }

    document.getElementById("issueMsg").innerText = "Issue submitted. Thank you!";
    document.getElementById("issueText").value = "";
}
