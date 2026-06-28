const fs = require("fs");

fs.writeFile("hello.txt", "Hello Vishal!", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("File Created Successfully");
});