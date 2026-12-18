class person{
    eat(){
        console.log("eat");
    }
    slepp(){
        console.log("slepp");
    }

    work(){
        console.log("Do nothing");
    }
}

class eng extends person{
    work(){
        console.log("solve problems, build something");
    }
}


let pushkar = new eng();