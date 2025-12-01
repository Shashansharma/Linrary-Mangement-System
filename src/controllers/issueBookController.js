const express=require("express");
const Issuebook=require("../models/Issuebook");


issueBook=async(request , response)=>{
    try{
        const {bookId , bookName , studentId , studentName , issueDate , returnDate}=request.body;

        const book = await book.findById(bookId);

        if(!book){
            return response.status(404).json({message:"Book Not Found"});
        }

        const student = await User.findById(studentId);

        if(!student){
            return response.status(404).json({message:"Student Not Found"});
        }

        if(book.quantity <1){
            return response.status(400).json({message:"Book Not Available"});
        }

        const newBook = {
            bookId,
            bookName,
            studentId,
            studentName,
            issueDate,
            returnDate,
            status:"Issued"
        };

        const issuedBook = new Issuebook(newBook);
        await issuedBook.save();

        book.quantity =book.quantity -1;
        await book.save();

        response.status(201).json({message:"Book Issued Successfully", data: issuedBook});
    }
    catch(error){
        response.status(500).json({message:error.message});
    }
} ;

returnBook=async(request , response)=>{
    try{
        const issueBook=await Issuebook.findById(request.params.id);

        if(!issueBook){
            return response.status(404).json({message:"Issued Book Not Found"});
        }
        if(issueBook.status ==="Returned"){
            return response.status(400).json({message:"Book Already Returned"});
        }

        issueBook.status="Returned";
        await issueBook.save();
        response.status(200).json({message:"Book Returned Successfully", data: issueBook});
    }

    catch(error){
        response.status(500).json({message:error.message});
    }

};