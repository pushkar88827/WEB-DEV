const button = document.getElementById("btn1");
const box = document.querySelector(".div");

button.addEventListener("click", (event) => {
  console.log("Event type:", event.type); // "click"
  console.log("Clicked element:", event.target); // the button
  console.log("Listener attached to:", event.currentTarget); // also the button

  box.textContent = `You clicked the button. Event: ${event.type}`;
});