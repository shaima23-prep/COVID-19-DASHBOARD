document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("signupForm");
  if (!form) return; // sécurité si on n'est pas sur la page signup

  const formMessage = document.getElementById("formMessage");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    formMessage.textContent = "";

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const message = document.getElementById("message");

    let isValid = true;

    // reset erreurs
    [name, email, password, confirmPassword, message].forEach(field => {
      field.classList.remove("is-invalid");
    });

    if (name.value.trim().length < 3) {
      name.classList.add("is-invalid");
      isValid = false;
    }

    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      email.classList.add("is-invalid");
      isValid = false;
    }

    if (password.value.length < 8) {
      password.classList.add("is-invalid");
      isValid = false;
    }

    if (confirmPassword.value !== password.value) {
      confirmPassword.classList.add("is-invalid");
      isValid = false;
    }

    if (message.value.trim() !== "" && message.value.trim().length < 10) {
      message.classList.add("is-invalid");
      isValid = false;
    }

    if (!isValid) {
      formMessage.textContent = "Please fix errors above and resubmit.";
      return;
    }

    const signupData = {
      name: name.value.trim(),
      email: email.value.trim(),
      password: password.value,
      message: message.value.trim()
    };

    localStorage.setItem("signup", JSON.stringify(signupData));

    formMessage.classList.remove("text-danger");
    formMessage.classList.add("text-success");
    formMessage.textContent = "Form submitted successfully! 🎉";

    form.reset();
  });
});
