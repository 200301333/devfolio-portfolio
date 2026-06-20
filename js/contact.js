const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

  e.preventDefault();

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("subjectError").textContent = "";
  document.getElementById("messageError").textContent = "";

  let isValid = true;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "") {
    document.getElementById("nameError").textContent =
      "Name is required";
    isValid = false;
  }

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent =
      "Enter a valid email";
    isValid = false;
  }

  if (subject === "") {
    document.getElementById("subjectError").textContent =
      "Subject is required";
    isValid = false;
  }

  if (message === "") {
    document.getElementById("messageError").textContent =
      "Message is required";
    isValid = false;
  }

  if (isValid) {

    form.style.display = "none";

    document.getElementById("successMessage").innerHTML =
      "<h2>Thanks for reaching out! I'll get back to you soon.</h2>";
  }

});