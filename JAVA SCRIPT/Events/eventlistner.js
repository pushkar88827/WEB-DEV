const clickButton = document.getElementById("clickButton");
const clickResult = document.getElementById("clickResult");

const hoverBox = document.getElementById("hoverBox");
const mouseResult = document.getElementById("mouseResult");

const nameInput = document.getElementById("nameInput");
const inputResult = document.getElementById("inputResult");
const keyResult = document.getElementById("keyResult");

const demoForm = document.getElementById("demoForm");
const emailInput = document.getElementById("emailInput");
const formResult = document.getElementById("formResult");

// Click event: button click hone par function chalega.
clickButton.addEventListener("click", (event) => {
  clickResult.textContent = `Event: ${event.type}. Button click hua!`;

  // Event object ki details browser console mein dikhao.
  console.log("Event type:", event.type);
  console.log("Event target:", event.target);
  console.log("Listener wala element:", event.currentTarget);
});

// Mouse events: box par mouse aane aur jaane par.
hoverBox.addEventListener("mouseover", (event) => {
  hoverBox.classList.add("active");
  mouseResult.textContent = `Event: ${event.type}. Mouse box ke upar hai.`;
});

hoverBox.addEventListener("mouseout", (event) => {
  hoverBox.classList.remove("active");
  mouseResult.textContent = `Event: ${event.type}. Mouse box se bahar hai.`;
});

// Input event: text field ka content badalne par.
nameInput.addEventListener("input", (event) => {
  const name = event.target.value.trim();
  inputResult.textContent = name
    ? `Aap type kar rahe ho: ${name}`
    : "Aapne abhi kuch nahi likha.";
});

// Keyboard event: input focus mein key press hone par.
nameInput.addEventListener("keydown", (event) => {
  keyResult.textContent = `Aakhri key: ${event.key}`;
});

// Submit event: form submit hone par.
demoForm.addEventListener("submit", (event) => {
  // Page refresh hone se roko, taaki demo yahin dikh sake.
  event.preventDefault();

  formResult.textContent =
    `Form submit hua! Email: ${emailInput.value}`;
});