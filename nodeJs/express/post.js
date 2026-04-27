//在express里面并没有提供获取post请求体的API，这时候就可以借助其它第三包来获取
//一个express中间件叫做  body-parser 可以为req添加一个属性--body，记录了post请求体的参数，为一个对象
//第一步：安装  npm install --save body-parser
//第二部：配置  app.use(bodyParser.urlencoded({extended:false}))
//             app.use(bodyParser.json())


const bodyParser = require('body-parser')           //这里需要引包
const express = require('express')

let app = express();
//配置
app.engine('html',require('express-art-template'))      //配置在express里面使用art-template
app.use(bodyParser.urlencoded({extended:false}))        //配置在express里面使用body-parser
app.use(bodyParser.json())

//当以post类型发送/post的请求时使用
app.post('/post',function(req,res){
    res.send(req.body)                  //req的body参数里面记录了post请求的请求体
})

//当以get类型发送/post的请求时使用
app.get('/post',function(req,res){
    res.render('demo02.html',{
        name:'张*3===张三===三张',
        content:'hello world'
    })
})

app.listen(3000,function(){
    console.log("running...")
})

