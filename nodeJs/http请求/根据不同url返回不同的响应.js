let http = require('http');     

let server = http.createServer();   

server.on("request",function(request,response){     
    console.log('接收请求成功了')
    console.log('发送请求的路径为：'+request.url);    
    if(request.url==='/login'){                     //判断url的值来进行响应的发送
        response.write('zhang qing xin shi sha bi');
    }
    if(request.url==="/apples"){
        response.end(JSON.stringify([       //发送的响应只能为字符串
            {
                name:'绿苹果',
                color:'green'
            },
            {
                name:'红苹果',
                color:'red'
            }
        ]))
    }else{
        response.write('hello');        
        response.write(' nodeJS');
        response.end('  I love china');             //也可以直接在end里面添加响应数据
    }
});

server.listen('3000',function(){        
    console.log('服务器启动成功了，可以通过，可以通过http://127.0.0.1:3000 来进行访问');       
})