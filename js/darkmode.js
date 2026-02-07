const togglebutton = document.getElementById("togglemode");
const body = document.body;

togglebutton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    togglebutton.textContent = "Light Mode";
  } else {
    togglebutton.textContent = " Dark Mode";
  }
});
