
import fs from "fs";
import http from "http";

const server = http.createServer((req, res) => {

    const url = req.url;
    const method = req.method;

    const write = (msg) => {
        res.write(msg);
        res.end();
    };

    if (url.startsWith("/user/") && method === "PATCH") {

        const id = req.url.split("/")[2];

        let data = "";

        req.on("data", (chunk) => {
            data += chunk;
        });

        req.on("end", () => {

            const update = JSON.parse(data);

            const file = fs.readFileSync("./users2.json", "utf-8");
            const users = JSON.parse(file);

            // Find user by ID
            const user = users[id];

            if (user) {

                if (update.name !== undefined)
                    user.name = update.name;

                if (update.email !== undefined)
                    user.email = update.email;

                if (update.age !== undefined)
                    user.age = update.age;

                fs.writeFileSync(
                    "./users2.json",
                    JSON.stringify(users, null, 2)
                );

                write("User updated successfully");

            } else {
                write("User not found");
            }

        });

    } else {
        write("Route not found");
    }

});

server.listen(3002, () => {
    console.log("The server is running");
});
