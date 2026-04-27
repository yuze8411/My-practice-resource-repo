const template = require('art-template');           //导入核心模块，返回一个方法
const path = require('path');

const views = path.join(__dirname,'views','条件判断.art');         //获取绝对路径     __dirname表示当前文件的绝对路径
const html = template(views,{           //第一个参数为模板文件的绝对路径
    name:'张三',                        //第二个参数为一个对象，记录的是期望传递到模板文件的数据
    age:20                              //根据模板和数据进行加载模板，返回值为一个字符串，表示生成好的html模板
})

console.log(html);

