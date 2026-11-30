// Spherule Connect - Program Search and Filter

const searchInput = document.getElementById("programSearch");
const categoryFilter = document.getElementById("categoryFilter");
const programCards = document.querySelectorAll(".program-card");

function filterPrograms() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    programCards.forEach(function(card) {
        const cardCategory = card.dataset.category;

        const categoryKeywords = {
            education: "education learning students school teaching skills",
            health: "health healthcare well-being awareness medical",
            environment: "environment nature sustainability green",
            women: "women empowerment women skills confidence"
        };

        const searchableText = categoryKeywords[cardCategory] || "";

        const matchesSearch =
            searchText === "" ||
            cardCategory.includes(searchText) ||
            searchableText.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.classList.remove("hidden");
        } else {
            card.classList.add("hidden");
        }
    });
}

searchInput.addEventListener("input", filterPrograms);
categoryFilter.addEventListener("change", filterPrograms);

console.log("Spherule Connect JavaScript is working!");
// =========================
// PROGRAM DETAILS POPUP
// =========================

const programModal = document.getElementById("programModal");
const closeModalButton = document.getElementById("closeModal");

const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

// Information for each program
const programDetails = {
    education: {
        icon: "📚",
        title: "Education Program",
        description: "Our education initiatives aim to improve access to learning opportunities, support students, encourage skill development, and help communities build a brighter future."
    },

    health: {
        icon: "❤️",
        title: "Health & Well-being",
        description: "Our health initiatives focus on community awareness, health education, well-being, preventive care awareness, and encouraging healthier lives."
    },

    environment: {
        icon: "🌱",
        title: "Environment Program",
        description: "Our environmental initiatives encourage sustainability, environmental awareness, responsible resource use, and community participation in protecting nature."
    },

    women: {
        icon: "👩‍💼",
        title: "Women Empowerment",
        description: "Our initiatives support women through awareness, learning opportunities, skill development, confidence building, and participation in community activities."
    }
};

// Add click functionality to every program card
programCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const category = card.dataset.category;
        const details = programDetails[category];

        if (details) {

            modalIcon.textContent = details.icon;
            modalTitle.textContent = details.title;
            modalDescription.textContent = details.description;

            programModal.classList.add("active");
        }

    });

});

// Close popup using the X button
closeModalButton.addEventListener("click", function() {
    programModal.classList.remove("active");
});

// Close popup by clicking outside the popup
programModal.addEventListener("click", function(event) {

    if (event.target === programModal) {
        programModal.classList.remove("active");
    }

});

// Close popup using the Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        programModal.classList.remove("active");
    }

});
// =========================
// VOLUNTEER FORM SUBMISSION
// =========================

const volunteerForm = document.getElementById("volunteerForm");
const formMessage = document.getElementById("formMessage");

volunteerForm.addEventListener("submit", async function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Collect form information
    const volunteer = {
        name: document.getElementById("volunteerName").value,
        email: document.getElementById("volunteerEmail").value,
        phone: document.getElementById("volunteerPhone").value,
        program: document.getElementById("volunteerProgram").value,
        message: document.getElementById("volunteerMessage").value
    };

    // Show a temporary message
    formMessage.textContent = "Submitting your application...";
    formMessage.style.color = "#666";

    try {

        // Send data to the backend
        const response = await fetch("/api/volunteers", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(volunteer)
        });

        const result = await response.json();

        if (response.ok && result.success) {

            // Show success message
            formMessage.textContent =
                `Thank you, ${volunteer.name}! Your application has been saved successfully.`;

            formMessage.style.color = "#466b4b";

            // Clear the form
            volunteerForm.reset();

            console.log("Registration saved successfully!");

        } else {

            formMessage.textContent =
                "Something went wrong. Please try again.";

            formMessage.style.color = "red";

        }

    } catch (error) {

        // Handle server connection errors
        formMessage.textContent =
            "Unable to connect to the server. Please try again.";

        formMessage.style.color = "red";

        console.error("Error:", error);

    }

});