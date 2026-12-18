import fs from'fs'

fs.watch("notes.txt",(filename,eventType)=>{
    console.log("Filename: ",filename);
    console.log("Event: ",eventType);
})
