const fs = require("fs");
fs.rmdir("Backend", (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log("Folder Deleted");
});
