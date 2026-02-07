document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".form");
    const enrollBtn = document.querySelector(".enroll_button");

    const fullname = document.getElementById("fullname");
    const birthdate = document.getElementById("birthdate");
    const age = document.getElementById("age");
    const gender = document.getElementById("gender");
    const email = document.getElementById("email");
    const course = document.getElementById("course");
    const year = document.getElementById("year");

    // Prevent manual age input
    age.readOnly = true;

    // Auto-calculate age
    birthdate.addEventListener("change", () => {
        const today = new Date();
        const birth = new Date(birthdate.value);

        if (birth > today) {
            alert("Birthdate cannot be in the future.");
            birthdate.value = "";
            age.value = "";
            return;
        }

        let calculatedAge = today.getFullYear() - birth.getFullYear();
        const m = today.getMonth() - birth.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
            calculatedAge--;
        }

        age.value = calculatedAge;
    });

    // Enroll button validation
    enrollBtn.addEventListener("click", (e) => {
        e.preventDefault();

        // If everything is blank
        if (
            fullname.value.trim() === "" &&
            birthdate.value.trim() === "" &&
            gender.value.trim() === "" &&
            email.value.trim() === "" &&
            course.value.trim() === "" &&
            year.value.trim() === ""
        ) {
            alert("Please fill out the form.");
            return;
        }

        // Validation rules
        const nameRegex = /^[A-Za-z\s,.-]+$/;
        if (!fullname.value.trim()) {
            alert("Full Name is required.");
            return;
        }
        if (!nameRegex.test(fullname.value)) {
            alert("Full Name should not contain numbers or invalid characters.");
            return;
        }

        if (!birthdate.value) {
            alert("Please enter your birthdate.");
            return;
        }

        if (!age.value || age.value <= 0 || age.value > 100) {
            alert("Invalid age. Please check your birthdate.");
            return;
        }

        if (!gender.value) {
            alert("Please select your gender.");
            return;
        }

        if (!email.value.includes("@") || email.value.startsWith("@") || email.value.endsWith("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        if (!course.value) {
            alert("Please select a course.");
            return;
        }

        if (!year.value) {
            alert("Please select your year level.");
            return;
        }

        // Success
        alert("You have successfully submitted your application. Please wait for confirmation of enrollment.");
        form.reset();
        age.value = ""; 
    });
});
