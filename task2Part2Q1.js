
import http from "http";
import fs from "fs";

const server = http.createServer((req, res) => {

    const url = req.url;
    const methode = req.method;

    const write = (msg) => {
        res.write(msg);
        res.end();
    };

    if (url == "/user" && methode == "POST") {

        let data = "";
        req.on("data", (chunk) => {
            data += chunk;
        });

        req.on("end", () => {

            const newUser = JSON.parse(data);
            const file = fs.readFileSync("./users2.json", "utf8");
            const users = JSON.parse(file);
            let exists = false;
            for (const id in users) {
                if (users[id].email == newUser.email) {
                    exists = true;
                    break;
                }
            }
            if (exists) {
                write("Email already exists");

            } else {
                let newId = 1;

                for (const id in users) {
                    if (Number(id) >= newId) {
                        newId = Number(id) + 1;
                    }
                }
                newUser.id = newId;
                users[newId] = newUser;
                fs.writeFileSync(
                    "./users2.json",
                    JSON.stringify(users, null, 2)
                );
                write("User added successfully");
            }

        });

    } else {

        write("Route not found");

    }

});

server.listen(3001, () => {
    console.log("server is running on port 3001");
});
