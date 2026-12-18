import fs from'fs'

const readStream=fs.createReadStream("notes.txt",{encoding:"utf-8"});

readStream.on("end",()=>{
    console.log("File has been read completely");
})
readStream.on("error",(err)=>{
    console.log(err);
})