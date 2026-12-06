let div = document.querySelector("div");
console.log(div);

let id = div.getAttribute("id");
console.log(id);

let yt = div.getAttribute("name");
console.log(yt);

div.setAttribute("id", "newId");
console.log(div.getAttribute("id"));