
const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get student information
    const studentName = document.getElementById("studentName").value.trim();
    const schoolName = document.getElementById("schoolName").value.trim();
    const course = document.getElementById("course").value.trim();

    // Get message element
    const formMessage = document.getElementById("formMessage");

    // Check empty fields
    if (studentName === "" || schoolName === "" || course === "") {
        formMessage.textContent = "Please fill in all fields!";
        return;
    }

    // Display student information on the card
    document.getElementById("cardStudentName").textContent = studentName;
    document.getElementById("cardSchoolName").textContent = schoolName;
    document.getElementById("cardCourse").textContent = "Course: " + course;

    // Generate student card number
    document.getElementById("cardNumber").textContent =
        "Card No: SC-" + Math.floor(100000 + Math.random() * 900000);

    // Display the card
    document.getElementById("cardResult").hidden = false;

    // Clear message
    formMessage.textContent = "";
});
