let fs = require('fs');
fs.writeFile('./m.text',"node写入",function(data){
    if(data===null){
        console.log("写入成功")
    }
})