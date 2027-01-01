// =========================================
// REUSABLE FORM VALIDATION HELPER
// Used for both Contact Form and Demo Order Form
// =========================================
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function setupFormValidation(config) {
    const form = document.getElementById(config.formId);
    const nameInput = document.getElementById(config.nameId);
    const emailInput = document.getElementById(config.emailId);
    const textInput = document.getElementById(config.textId);
    const consentInput = document.getElementById(config.consentId);

    const nameError = document.getElementById(config.nameErrorId);
    const emailError = document.getElementById(config.emailErrorId);
    const textError = document.getElementById(config.textErrorId);
    const consentError = document.getElementById(config.consentErrorId);
    const successMsg = document.getElementById(config.successId);

    // Clear individual error messages as soon as the user updates a field
    nameInput.addEventListener("input", () => {
        nameError.textContent = "";
        successMsg.textContent = "";
    });

    emailInput.addEventListener("input", () => {
        emailError.textContent = "";
        successMsg.textContent = "";
    });

    textInput.addEventListener("input", () => {
        textError.textContent = "";
        successMsg.textContent = "";
    });

    consentInput.addEventListener("change", () => {
        consentError.textContent = "";
        successMsg.textContent = "";
    });

    // Validate all fields on submit
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let isValid = true;

        // 1. Name check: not empty and at least 2 characters
        if (nameInput.value.trim().length < 2) {
            nameError.textContent = "Please enter your name (at least 2 characters).";
            isValid = false;
        }

        // 2. Email check: valid format
        if (!isValidEmail(emailInput.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // 3. Message / Address check: at least 10 characters
        if (textInput.value.trim().length < 10) {
            textError.textContent = config.textErrorMessage;
            isValid = false;
        }

        // 4. Consent checkbox check
        if (!consentInput.checked) {
            consentError.textContent = "Please check the consent box before submitting.";
            isValid = false;
        }

        // Show green confirmation message if everything is valid
        if (isValid) {
            successMsg.textContent = config.successMessage;
            form.reset();
        }
    });
}

// Attach validation to the Demo Order / Inquiry Form
setupFormValidation({
    formId: "orderForm",
    nameId: "orderName",
    emailId: "orderEmail",
    textId: "orderAddress",
    consentId: "orderConsent",
    nameErrorId: "orderNameError",
    emailErrorId: "orderEmailError",
    textErrorId: "orderAddressError",
    consentErrorId: "orderConsentError",
    successId: "orderSuccess",
    textErrorMessage: "Please enter an address or order note (at least 10 characters).",
    successMessage: "Demo inquiry submitted successfully!"
});

// Attach validation to the Contact Form
setupFormValidation({
    formId: "contactForm",
    nameId: "contactName",
    emailId: "contactEmail",
    textId: "contactMessage",
    consentId: "contactConsent",
    nameErrorId: "contactNameError",
    emailErrorId: "contactEmailError",
    textErrorId: "contactMessageError",
    consentErrorId: "contactConsentError",
    successId: "contactSuccess",
    textErrorMessage: "Please write a message of at least 10 characters.",
    successMessage: "Thanks! Your message has been validated and sent."
});