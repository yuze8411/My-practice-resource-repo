let fs = require('fs');
fs.readFile('./t.txt',function(error,data){
    if(data){
        console.log(data.toString())
    }else{
         console.log(error.toString());
    }
})