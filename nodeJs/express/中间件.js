let express = require('express')

let app = express()

app.use(function(req,res,next){
    console.log(1)
    next()
})
app.use('/a',function(req,res,next){
    console.log(2)
    next()
})
app.use('/b',function(req,res,next){
    console.log(3)
    next()
})
app.use(function(req,res,next){
    console.log(4)
    next()              //没有下一个中间件时会输出Cannot get 路径
})

app.listen(3000,function(){
    console.log("3000 running...")
})