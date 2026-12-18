import fs from "fs/promises"

fs.writeFile("notes.txt","FS module")
.then((response)=>{
    console.log(response);
})

.catch((error)=>{
console.log(error)
})