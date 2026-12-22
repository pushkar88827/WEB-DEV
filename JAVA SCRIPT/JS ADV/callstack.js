// function hello(){
//     console.log("hello");
// }

// function demo(){
//     hello();
// }

// console.log("Calling demo function");
// demo();
// console.log("done, bye!");


function one() {
    return 1;
}

function two() {
    return one() + one();
}

function three() {
    let ans = two() + one();
    console.log(ans);
}