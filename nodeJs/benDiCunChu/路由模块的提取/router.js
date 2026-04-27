const express = require('express');

//创建一个路由容器，用来存储旅游，便于与在app.js使用路由
let router = express.Router();

router.get('/',function(req,res){
    res.send('hello')
})

module.exports = router;        //导出