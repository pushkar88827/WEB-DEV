let newbtn = document.createElement("button");
newbtn.innerHTML = "Click Me";
console.log(newbtn);

let div = document.querySelector("div");
div.prepend(newbtn);




let newheading = document.createElement("h1");
newheading.innerHTML = "Hello World";
div.appendChild(newheading);
