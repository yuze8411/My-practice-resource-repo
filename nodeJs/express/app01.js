const express = require('express')       //加载express模块

let app = express();                     //创建服务器，相当于 let server = http.createServer();
app.get('/',function(req,res){           //设置请求，当请求路径为/(?之前的)时发送响应(用send发送，类型会自动设置的)
    res.send('hello express!!');
})
app.use('/public/',express.static('./public'));         //设置静态资源获取，当请求路径以/public/开头时，就会获取开放的public目录中的所有需要的静态资源,会自动设置发送响应
app.get('/apple',function(req,res){        
    console.log(req.query);     //可以用req.query来获取请求路径?之后的参数对象，注意只能拿到get请求的参数
    res.send('apple');
})

app.listen(3000,function(){              //启动服务器
    console.log('running~~');
})

//使用 npm init -y         Create a package.json file
//使用 npm install --save express       下载express

// nodemon  来启动服务器，当修改时会自动重启

//路由就是分发资源，就像上面分发了/  和  /apple  两个，就是