const http = require('http');
const fs = require('fs');
const url = require('url');
const template = require('art-template')
const express = require('express');
let server = http.createServer();

let contents = [
    
]
server.on('request',function(req,res){
    let pathObj = url.parse(req.url,true);
    let pathName = pathObj.pathname;
    let pathquery = pathObj.query;  
    if(pathName === '/mainPage' || pathName === '/'){                   //进入主页用的
        fs.readFile('./template/main.html',function(err,data){
            if(err){
                res.end('404 NotFound');
            }else{
                let html = template.render(data.toString(),{
                    contents : contents
                })
                res.setHeader('Content-Type','text/html;charset=utf-8')
                res.end(html);
            }
        })      
    }else if(pathName.startsWith('/public/')){                       //静态资源用的
        fs.readFile('.'+pathName,function(err,data){
            if(err){
                res.end('404 NotFound');
            }else{
                res.setHeader('Content-Type','text/css;charset=utf-8')
                res.end(data);
            }
        })
    }else if(pathName === '/release'){                         //跳转到发布页用的
        fs.readFile('./template/release.html',function(err,data){
            if(err){
                res.end('404 NotFound');
            }else{
                res.setHeader('Content-Type','text/html;charset=utf-8')
                res.end(data);
            }
        })
    }else if(pathName === '/liaotian'){                 //添加数据同时重定向
        let content = {};
        content.name = pathquery.name;
        content.content = pathquery.content;
        contents.unshift(content);
        res.statusCode = 302;
        res.setHeader('Location','/');
        res.end();
    }else{
        res.end('404')
    }
})

server.listen(3000,function(){
    console.log('running...');
})