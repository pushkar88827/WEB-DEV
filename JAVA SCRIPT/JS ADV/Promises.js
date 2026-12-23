//imagine a database

function savetoDb(data,success,failure){
    let internetspeed = Math.floor(Math.random()* 10) +1;
    if(internetspeed > 4){
        success();
    }
    else{
        failure();
    }
    console.log("Saved to database");
}

savetoDb(
    "Apna clg",
    () => {
        console.log("Success: Your data was saved");
        savetoDb(
            "Hello Eorld",
        ()=>{
            console.log("Success2: Data2 saved");
        }, 
         ()=>{
            console.log("Failure: Week Connection");
         }
        );
    },
    () => {
        console.log("Failure: Your data was saved");
    }
);

