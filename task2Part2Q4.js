
import http from "http"
import fs from "fs"

const server = http.createServer((req, res) => {

    const url = req.url
    const methode = req.method

    const write = (msg) => {
        res.write(msg)
        res.end()
    }

    if (url == "/user" && methode == "GET") {

        const file = fs.readFileSync("./users2.json", "utf8")

        const users = JSON.parse(file)

        write(JSON.stringify(users))

    } else {
        write("Route not found")
    }

})

server.listen(3004, () => {
    console.log("server is running")
})
