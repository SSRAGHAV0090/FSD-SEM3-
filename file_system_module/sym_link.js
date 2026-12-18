fs.rename("config.txt","notes.txt",(err)=>{
    if(err){
        console.log(err);
        return
    }
    console.log("File name changed");
})



