const mongoose= require('mongoose');

mongoose.connect('mongodb+srv://sonu:Shashank@1550@cluster0.rvppiel.mongodb.net/?appName=Cluster0' , );
const db= mongoose.connection;

db.on('connected' , ()=>{

    console.log('Database connected successfully');
});

db.on('error' , (err)=>{
    console.log('Database connection error: ' + err);
});

module.exports= db;