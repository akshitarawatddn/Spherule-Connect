// =========================
// ADMIN DASHBOARD
// =========================

// Find elements on the admin page
const volunteerTableBody = document.getElementById("volunteerTableBody");

const totalVolunteers = document.getElementById("totalVolunteers");
const educationCount = document.getElementById("educationCount");
const healthCount = document.getElementById("healthCount");
const otherCount = document.getElementById("otherCount");

const refreshButton = document.getElementById("refreshButton");
const programFilter = document.getElementById("programFilter");
let allVolunteers = [];

// Function to load volunteer registrations
function displayVolunteers() {
    const selectedProgram = programFilter.value;

    const filteredVolunteers = allVolunteers.filter(function(volunteer) {
        return selectedProgram === "all" ||
               volunteer.program === selectedProgram;
    });

    volunteerTableBody.innerHTML = "";

    if (filteredVolunteers.length === 0) {
        volunteerTableBody.innerHTML = `
            <tr>
                <td colspan="7">No registrations found.</td>
            </tr>
        `;
        return;
    }

    filteredVolunteers.forEach(function(volunteer) {
        const row = document.createElement("tr");

        const date = volunteer.date
            ? new Date(volunteer.date).toLocaleDateString()
            : "N/A";

        const values = [
            volunteer.name || "N/A",
            volunteer.email || "N/A",
            volunteer.phone || "N/A",
            volunteer.program || "N/A",
            volunteer.message || "N/A",
            date
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Create Delete button
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            deleteVolunteer(volunteer.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        volunteerTableBody.appendChild(row);
    });
}
    

       
async function deleteVolunteer(id) {
    const confirmed = confirm("Delete this registration?");

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`/api/volunteers/${id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            await loadVolunteers();
        }
    }
    catch (error) {
        console.error("Delete error:", error);
        alert("Unable to delete registration.");
    }
}
async function loadVolunteers() {

    try {

        // Request data from backend
        const response = await fetch("/api/volunteers");

        const volunteers = await response.json();
allVolunteers = volunteers;
        // Update total number
        totalVolunteers.textContent = volunteers.length;

        // Count programs
        let education = 0;
        let health = 0;
        let other = 0;

        volunteers.forEach(function(volunteer) {

            if (volunteer.program === "Education") {
                education++;
            }

            else if (volunteer.program === "Health") {
                health++;
            }

            else {
                other++;
            }

        });

        // Update statistic cards
        educationCount.textContent = education;
        healthCount.textContent = health;
        otherCount.textContent = other;

        // Clear old table content
       
        displayVolunteers();
    }
    catch (error) {

        console.error("Error loading volunteers:", error);

        volunteerTableBody.innerHTML = `
            <tr>
                <td colspan="6">
                    Unable to load registrations.
                </td>
            </tr>
        `;

    }

}

loadVolunteers();

refreshButton.addEventListener("click", loadVolunteers);

programFilter.addEventListener("change", displayVolunteers);