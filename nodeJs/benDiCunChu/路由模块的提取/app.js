const express = require('express');

let app = express();

let router = require('./router.js')
app.use(router)         //把路由容器挂载到app服务中

app.listen(3000,function(){
    console.log('running...')
})