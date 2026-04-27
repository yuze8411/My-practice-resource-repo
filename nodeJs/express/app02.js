const express = require('express');

let app = express();

//app.use('/public/',express.static('./public'));             //设置静态资源获取，当请求路径以/public/开头时，就会获取开放的public目录中的所有需要的静态资源(./public/....),会自动设置发送响应
app.use('/a/',express.static('./public'))                   //设置静态资源，当请求路径以/a/开头时，就会获取开放的public目录中的所有需要的静态资源(./public/....)...为/a/后面的路径,会自动设置发送响应
//app.use(express.static('./public'));                  //设置静态资源，和上面的区别就是发送的请求路径里面不能再带有/public了
app.get('/',function(req,res){
    res.send('hello');
})

app.listen(3001,function(){
    console.log('running...')
})