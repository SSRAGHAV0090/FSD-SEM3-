import fs from 'fs'

// create operation
fs.writeFile("notex.txt",()=>{
    if(err){
        console.log(err);
        return
    }
    console.log("File Created");
})


//read operation
fs.readFile("notes.txt",(err,data)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("Data: ",data);
    
})