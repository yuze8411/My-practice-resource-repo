const template = require('art-template');
const fs = require('fs');
fs.readFile('./views/render.html',function(err,data){
    if(err){
        console.log('读取文件失败了')
    }else{
        let res = template.render(data.toString(),{         //使用template的render方法来根据模板的字符串进行模板生成(较根据绝对路径来生成的区别就是需要读取文件的内容，转成字符串后再进行生成)
            name:'张三',
            age:18
        })
        console.log(res)
    }
})