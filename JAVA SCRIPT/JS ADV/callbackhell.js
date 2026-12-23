h1 = document.querySelector("h1");

function changecolor(color){
    h1.style.color = color;
}

setTimeout(changecolor("red"),1000);

setTimeout(changecolor("orange"),2000);

setTimeout(changecolor("green"),3000);