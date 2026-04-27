let http = require('http');
let fs = require('fs');
let server = http.createServer();
server.on('request',function(req,res){
    let url = req.url;
    if(url==='/login'||url==='/login?'){
        fs.readFile('./login.html',function(err,data){
            if(err){
                res.end('404 NotFind')
            }else{
                res.setHeader("Content-Type","text/html;charset=utf-8");
                res.end(data.toString());
            }
        })
    }else if(url==='/mainPage?'){
        fs.readFile('./mainPage.html',function(err,data){
            if(err){
                res.end('404 NotFind')
            }else{
                res.setHeader("Content-Type","text/html;charset=utf-8");
                res.end(data.toString());
            }
        })
    }else{
        res.end('404 NotFind')
    }
})
server.listen(3000,function(){
    console.log('服务器启动成功~');
}) 
