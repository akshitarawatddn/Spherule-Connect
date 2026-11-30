const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Allow server to receive JSON data
app.use(express.json());

// Serve the frontend website
app.use(express.static("public"));

// Location of our volunteer data file
const volunteerFile = path.join(__dirname, "../data/volunteers.json");

// API to receive volunteer registrations
// API to retrieve all volunteer registrations
app.get("/api/volunteers", (req, res) => {

    let volunteers = [];

    if (fs.existsSync(volunteerFile)) {

        const fileData = fs.readFileSync(volunteerFile, "utf8");

        if (fileData) {
            volunteers = JSON.parse(fileData);
        }

    }

    res.json(volunteers);

});
app.post("/api/volunteers", (req, res) => {

    const volunteer = req.body;

    // Read existing registrations
    let volunteers = [];

    if (fs.existsSync(volunteerFile)) {
        const fileData = fs.readFileSync(volunteerFile, "utf8");

        if (fileData) {
            volunteers = JSON.parse(fileData);
        }
    }

    // Add new volunteer
    volunteer.id = Date.now();
    volunteer.date = new Date().toISOString();

    volunteers.push(volunteer);

    // Save updated registrations
    fs.writeFileSync(
        volunteerFile,
        JSON.stringify(volunteers, null, 2)
    );

    res.json({
        success: true,
        message: "Volunteer registration saved successfully!"
    });

});
// API to delete a volunteer registration
app.delete("/api/volunteers/:id", (req, res) => {
    let volunteers = [];

    if (fs.existsSync(volunteerFile)) {
        const fileData = fs.readFileSync(volunteerFile, "utf8");

        if (fileData) {
            volunteers = JSON.parse(fileData);
        }
    }

    const updatedVolunteers = volunteers.filter(function(volunteer) {
        return String(volunteer.id) !== req.params.id;
    });

    fs.writeFileSync(
        volunteerFile,
        JSON.stringify(updatedVolunteers, null, 2)
    );

    res.json({
        success: true,
        message: "Registration deleted."
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`Spherule Connect is running at http://localhost:${PORT}`);
});