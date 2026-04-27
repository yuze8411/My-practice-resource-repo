let http = require('http');     //加载http核心模块

let server = http.createServer();   //创建一个Web服务器，返回一个实例

server.on("request",function(request,response){     //接收请求，调用回调函数,参数为Request(请求的基本信息)，Response(响应)
    console.log('接收请求成功了')
    console.log('发送请求的路径为：'+request.url);    //request对象的url默认为‘/’，可以进行判断其值来处理请求  
    response.write('hello');        //发送响应
    response.write(' nodeJS');
    response.end();    //结束响应
});

server.listen('3000',function(){        //启动服务器
    console.log('服务器启动成功了，可以通过，可以通过http://127.0.0.1:3000 来进行访问');       //启动成功后调用回调函数
})