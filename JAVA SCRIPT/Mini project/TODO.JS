let btn = document.querySelector("button");
let input = document.querySelector("input");
let ul = document.querySelector("ul");

btn.addEventListener("click", function () {
  let item = document.createElement("li");
  item.append(document.createTextNode(input.value));

  let delbtn = document.createElement("button");
  delbtn.innerText = "Delete";
  delbtn.classList.add("delete");

  item.appendChild(delbtn);
  ul.appendChild(item);

  console.log(input.value);
  input.value = "";
});

ul.addEventListener("click", function (e) {
  if (e.target.classList.contains("delete")) {
    e.target.parentElement.remove();
  }
});