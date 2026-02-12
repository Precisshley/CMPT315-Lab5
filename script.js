

document.addEventListener("DOMContentLoaded", (event) => {
    const thumbnails = document.querySelectorAll(".thumb");
    const caption = document.getElementById("image-caption");

    thumbnails.forEach((thumb) => {
        thumb.addEventListener("click", () => {

            //remove expanded from all thumbnails
            thumbnails.forEach((t) => {
                const img = t.querySelector("img");
                img.classList.remove("expanded");
            });

            const city = thumb.getAttribute("data-city");
            const mainImage = thumb.querySelector("img");

            caption.textContent = "You selected: " + city;
            mainImage.classList.add("expanded");
        });

        thumb.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                thumb.click();
            }
        });
    });


    // input focus
    const inputs = document.querySelectorAll("input");
    inputs.forEach((input) => {
        input.addEventListener("focus", () => {
            input.classList.add("focused");
        });
        input.addEventListener("blur", () => {
            input.classList.remove("focused");
        });
    });


    // error message on form submission
    const form = document.getElementById("signup-form");

    const passwordErrorMessage = document.getElementById("error-password");
    const passwordInputField = document.getElementById("password");
    
    const usernameInput = document.getElementById("username");
    const nameErrorMessage = document.getElementById("error-username");

    const emailInputField = document.getElementById("email");
    const errorMessage = document.getElementById("error-email");

    const termsBox = document.getElementById("terms");
    const termsErrorMessage = document.getElementById("error-terms");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        var formIsValid = true;

        if (usernameInput.value.trim() === "") {
            nameErrorMessage.textContent = "Username is required";
            usernameInput.classList.add("error-border");
            nameErrorMessage.style.display = "block";
            formIsValid = false;
        }

        if (emailInputField.value.trim() === "" || !emailInputField.value.trim().includes("@") || !emailInputField.value.trim().includes(".")) { //check for @ and .
            errorMessage.textContent = "Enter a valid email address";
            emailInputField.classList.add("error-border");
            errorMessage.style.display = "block";
            formIsValid = false;
        }

        if (passwordInputField.value.length < 8) {
            passwordErrorMessage.textContent = "Password must be at least 8 characters";
            passwordInputField.classList.add("error-border");
            passwordErrorMessage.style.display = "block";
            formIsValid = false;
        }

        if (!document.getElementById("terms").checked) {
            termsErrorMessage.textContent = "You must accept the terms";
            termsErrorMessage.style.display = "block";
            formIsValid = false;
        } 

        if (formIsValid) {
            alert("Success! Thank you.");
        }

    });

    // username becomes valid
    usernameInput.addEventListener("input", () => {
        if (usernameInput.value.trim() !== "") {
            nameErrorMessage.style.display = "none";
            usernameInput.classList.remove("error-border");
        }
    });

    // email becomes valid
    emailInputField.addEventListener("input", () => {
        if (emailInputField.value.trim() !== "" && emailInputField.value.trim().includes("@") && emailInputField.value.trim().includes(".")) {
            errorMessage.style.display = "none";
            emailInputField.classList.remove("error-border");
        }
    });

    // password becomes valid
    passwordInputField.addEventListener("input", () => {
        if (passwordInputField.value.length >= 8) {
            passwordErrorMessage.style.display = "none";
            passwordInputField.classList.remove("error-border");
        }
    });

    //checkbox becomes valid
    termsBox.addEventListener("change", () => {
        if (termsBox.checked) {
            termsErrorMessage.style.display = "none";
        }
    });
    
});