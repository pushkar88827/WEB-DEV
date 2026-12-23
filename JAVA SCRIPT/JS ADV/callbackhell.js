h1 = document.querySelector("h1");

function changeColor(color, delay, nextColorChange) {
    setTimeout(() => {
        h1.style.color = color;

        if (nextColorChange) {
            nextColorChange();
        }
    }, delay);
}

changeColor("red", 1000, () => {
    changeColor("orange", 1000, () => {
        changeColor("yellow", 1000, () => {
            changeColor("green", 1000, () => {
                changeColor("blue", 1000);
            });
        });
    });
});





//Basic method
const p = document.querySelector("p");

function changeColor2(color, time) {
    setTimeout(() => {
        p.style.color = color;
    }, time);
}

changeColor2("red", 1000);
changeColor2("yellow", 2000);
changeColor2("green", 3000);


