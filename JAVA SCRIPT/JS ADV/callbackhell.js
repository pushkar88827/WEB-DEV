h1 = document.querySelector("h1");

function changecolor(color,delay,nextcolorchange){
    setTimeout(()=> {
        h1.style.color = color;
        nextcolorchange();
    }, delay);
}

changecolor("red",1000,() => {
    changecolor("orange",1000);
});



const p = document.querySelector("p");

function changeColor2(color, time) {
    setTimeout(() => {
        p.style.color = color;
    }, time);
}

changeColor2("red", 1000);
changeColor2("yellow", 2000);
changeColor2("green", 3000);


