const themeToggle =
  document.getElementById("themeToggle");

const savedTheme =
  localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-theme");

  if (
    document.body.classList.contains("dark-theme")
  ) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }

});
const navLinks =
  document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

  if (
    link.href === window.location.href
  ) {
    link.classList.add("active");
  }

});