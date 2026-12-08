const modeButton = document.querySelector("#mode");
let currentMode = "Light";

modeButton.addEventListener("click", () => {
  const body = document.body;

  if (currentMode === "Light") {
    currentMode = "Dark";
    body.style.backgroundColor = "black";
    body.style.color = "white";
  } else {
    currentMode = "Light";
    body.style.backgroundColor = "white";
    body.style.color = "black";
  }

  console.log("Current mode:", currentMode);
});