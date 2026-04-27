const http = require('http');
const fs = require('fs');
const url = require('url');
//为了放便的统一处理这些静态资源。默认把资源放到public目录中，接收的请求路径以/public/开头是就表示请求静态资源

let server = http.createServer();
server.on('request',function(req,res){
    let pathObj = url.parse(req.url,true);       //获取路径相关的对象，记录了路径的开头、?后面的呢内容等，true表示确定将query解析为一个对象
    let pathName = pathObj.pathname;        //路径的开头,不包含？之后的内容
    let pathquery = pathObj.query;          //记录了?之后的内容，为一个对象
    console.log(pathObj);
    if(pathName === '/'){
        fs.readFile('./views/mainPage.html',function(err,data){
            if(err){
                res.end('404 NotFind..')
            }else{
                res.end(data);      //由于在mainPage.html使用了link来使用静态的css资源，而同时没有传递该资源到客户端，就会不发加载样式
            }                       //页面中的么一个资源都会发送一个请求
        })
    }else if(pathName.startsWith('/public/')){                   //开放公共的静态资源，使浏览器发送的获取静态资源的请求都可以被响应
        fs.readFile('.'+pathName,function(err,data){
            if(err){
                res.end('404 NotFind..')
            }else{
                res.end(data);
            }
        })
    }else if(pathName === '/search'){
        res.setHeader("Content-Type","text/html;charset=utf-8");
        res.end(JSON.stringify(pathquery));
    }else if(pathName === '/personalPage'){
        fs.readFile('./views/personalPage.html',function(err,data){             
            if(err){                                                           
                res.end('404 NotFind..')
            }else{
                res.end(data);
            }
        })
    }else if(pathName === '/out'){                   //302状态码临时重定向
        res.statusCode = 302;
        res.setHeader('Location','/')                             //在请求头里面设置Location告诉客户端往哪重定向
        res.end()
    }else{
        res.end('404 NotFind..')
    }
})
server.listen(3000,function(){
    console.log('running...')
})