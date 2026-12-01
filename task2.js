import path from "path"
import { fileURLToPath } from "url"
import fs from "fs/promises"
import fs2 from "fs"
import { EventEmitter } from "events"
import os from "os";
import { createReadStream ,createWriteStream} from "fs";
import { createGzip } from "zlib";
import { pipeline } from "stream";
//Q2:
const getFileName=(filepath)=>{
    return path.basename(filepath)
}
console.log(getFileName( "/user/files/report.pdf" ))
console.log("-------------")

//Q1:
const getFilePathandDir=()=>{
   const file=fileURLToPath(import.meta.url)
   const dir=path.dirname(file)
   console.log({File:file,Dir:dir})
}
getFilePathandDir()
console.log("----------------")

//Q3:
 let pth={
     dir: "/folder",
      name: "app",
      ext: ".js"
    } 

const BuiltPathFromObj=(obj)=>{
    const pth=path.format(obj)
    const normpth=path.normalize( pth)
    return normpth
}
console.log(BuiltPathFromObj(pth))
console.log("------------------")

//Q4:
const getFileExt=(pth)=>{
    const ext=path.extname(pth)
    return ext
}
console.log(getFileExt("/docs/readme.md"))
console.log("------------------")

//Q5
const parseFunc=(pth)=>{
    const obj=path.parse(pth)
    let name=obj.name
    let ext=obj.ext
    return {Name:name,Ext:ext}
}
console.log(parseFunc("/home/app/main.js "))
console.log("------------------")

//Q6:
const checkAbsPth=(pth)=>{
    return path.isAbsolute(pth) 
}
console.log(checkAbsPth("/home/user/file.txt"))
console.log("------------------")

//Q7:
const Joinpth=(pth)=>{
    console.log(path.join(...pth))
}
let paTh=["src", "components", "App.js"]
Joinpth(paTh)
console.log("------------------")

//Q8
const resolveRElPth=(relPath)=>{
    let relativepath=path.resolve(relPath)
    console.log( relativepath)
}
resolveRElPth("./index.js")
console.log("------------------")

//Q9
const JoinTwoPth=(p1,p2)=>{
   // let paths=[p1,p2]
    let joinedpths=path.join(p1,p2)
    console.log( joinedpths)
}
JoinTwoPth("/folder1", "folder2/file.txt")
console.log("------------------")

//Q10
const deletes = async (fle) => {
    await fs.unlink(fle)
    console.log("The file is deleted")
}

deletes("D:\\documents\\assignments\\test.txt")
  .catch((err) =>{
     console.log(err.message)
    })
console.log("-----")

//Q11
const creatFolder=(folder)=>{
    fs2.mkdirSync(folder)
    console.log('success')
}
creatFolder("./newfolder")

//Q12
const event1=new EventEmitter()
event1.on("start",()=>{
    console.log("Welcome event triggered! ")
})

event1.emit("start")

//Q13
const event2=new EventEmitter()
event2.on("login",(username)=>{
    console.log(`user logged in: ${username}`)
})
event2.emit("login","ahmed")

//Q14
const fl=fs2.readFileSync("./text.txt","utf-8")
console.log(fl)

//Q15
await fs.writeFile("./asnc.txt","Async save")

//Q16
const checkDir=(dir)=>{
    return fs2.existsSync(dir)
}
console.log(checkDir("./asnc.txt"))

//Q17
const getInfo =()=>{
    return {
        Platform:os.platform(),
        Arch:os.arch()
    };
};
console.log(getInfo());

//Q18
const readstream=createReadStream("./readableStream.txt", {encoding: "utf8"})
readstream.on("data",(chunck)=>{
    console.log(chunck)
})
readstream.on("end", () => {
    console.log("finished");
});

//Q19

const writestream=createWriteStream("./async.txt") 
readstream.pipe(writestream)

//Q20
const read = createReadStream("./data.txt");
const write = createWriteStream("./data.txt.gz");
const gzip = createGzip();

pipeline(read, gzip, write, (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("File compressed successfully!");
    }
});