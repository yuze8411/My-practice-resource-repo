const express = require('express')

let app = express();
          //art
app.engine('html',require('express-art-template'))       //配置，使在express里面可以使用art-template,第一个参数表示当以该参数值为拓展名时会使用art-template模板引擎

app.get('/',function(req,res){          //express为response提供了一个render方法，当使用模板引擎时可以使用，第一个参数为views目录里面的模板文件，第二个参数为要传递的对象
    res.render('demo01.html',{
        name:'张三',
        age:18
    })
})

app.listen(3000,function(){
    console.log('running...')
})

//在express中使用art-template
//安装  npm install --save art-template express-art-template
//配置  app.engine('html',require('express-art-template'))