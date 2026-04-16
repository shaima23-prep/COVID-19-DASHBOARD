$(document).ready(function() {
  $("#contactForm").submit(function(e) {
    e.preventDefault(); 
    let valid = true;

    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const confirmPassword = $("#confirmPassword").val();

    if (name === "") {
      $("#name").addClass("is-invalid");
      valid = false;
    } else {
      $("#name").removeClass("is-invalid");
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
      $("#email").addClass("is-invalid");
      valid = false;
    } else {
      $("#email").removeClass("is-invalid");
    }

    if (password.length < 6) {
      $("#password").addClass("is-invalid");
      valid = false;
    } else {
      $("#password").removeClass("is-invalid");
    }

    if (password !== confirmPassword || confirmPassword === "") {
      $("#confirmPassword").addClass("is-invalid");
      valid = false;
    } else {
      $("#confirmPassword").removeClass("is-invalid");
    }

    if (valid) {
      alert("Form submitted successfully!");
      $("#contactForm")[0].reset();
    }
  });
});
