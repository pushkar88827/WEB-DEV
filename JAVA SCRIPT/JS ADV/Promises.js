// Imagine a database

function saveToDb(data, success, failure) {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;

    if (internetSpeed > 4) {
        console.log("Saved to database:", data);
        success();
    } else {
        failure();
    }
}

saveToDb(
    "Apna clg",
    () => {
        console.log("Success 1: Data saved");

        saveToDb(
            "Hello World",
            () => {
                console.log("Success 2: Data saved");

                saveToDb(
                    "Hello Pushkar",
                    () => {
                        console.log("Success 3: Data saved");
                    },
                    () => {
                        console.log("Failure 3: Weak connection");
                    }
                );
            },
            () => {
                console.log("Failure 2: Weak connection");
            }
        );
    },
    () => {
        console.log("Failure 1: Data could not be saved");
    }
);