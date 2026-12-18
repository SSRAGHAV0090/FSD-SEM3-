import express from 'express'
import fs from 'fs'
const app=express()
const bookData=JSON.parse(fs.readFileSync('books.json'))
console.log(bookData);

app.get('/books',(req,res)=>{
    res.status(200).json({
        status:'success',
        data:{
            books:bookData
        }
    })  
})

app.get("/books/:id",(req,res)=>{

    const book=bookData.find(book=>book.id===Number(req.params.id))

    if(!book){
        return res.status(404).json({
            status:'fail',
            message:'Book not found'
        })
    }

    res.status(200).json({
        status:'success',
        data:{
            books:book
        }
    })  
})

app.listen(8000,()=>{
    console.log('Server is running on port 8000');
})  


