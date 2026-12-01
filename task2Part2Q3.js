
import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {

    const url = req.url;
    const methode = req.method;

    const write = (msg) => {
        res.write(msg);
        res.end();
    };

    if (url.startsWith("/user/") && methode == "DELETE") {

        const file = fs.readFileSync("./users2.json", "utf8");

        const id = req.url.split("/")[2];

        const users = JSON.parse(file);

        const user = users[id];

        if (user) {

            delete users[id];

            fs.writeFileSync(
                "./users2.json",
                JSON.stringify(users, null, 2)
            );

            write("User deleted successfully");

        } else {
            write("User not found");
        }

    } else {
        write("Route not found");
    }

});

server.listen(3003, () => {
    console.log("server is running");
});
