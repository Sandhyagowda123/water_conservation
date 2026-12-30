
document.getElementById("reportForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let report = {
        name: document.getElementById("name").value,
        location: document.getElementById("location").value,
        issue: document.getElementById("issue").value,
        description: document.getElementById("description").value
    };

    let reports = JSON.parse(localStorage.getItem("reports")) || [];

    reports.push(report);

    localStorage.setItem("reports", JSON.stringify(reports));

    document.getElementById("message").textContent =
        "Report submitted successfully! Thank you for helping.";

    this.reset();
});

function takePledge() {
    localStorage.setItem("pledge", "accepted");

    document.getElementById("pledgeMessage").textContent =
        "Thank you! You have pledged to save water. 💧";
}

if (localStorage.getItem("pledge") === "accepted") {
    document.getElementById("pledgeMessage").textContent =
        "You have already taken the water conservation pledge! 💧";
}
