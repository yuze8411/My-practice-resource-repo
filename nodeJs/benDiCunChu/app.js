const express = require('express')
const fs = require('fs');

let app = express();
app.engine('html',require('express-art-template'))

app.get('/',function(req,res){
    fs.readFile('./db.json',function(err,data){
        if(err){
            res.send('404')
        }else{
            res.render('mainPage.html',{
                students:JSON.parse(data.toString()).students
            })
        }
    })
})

app.listen(3000,function(){
    console.log('running...')
})