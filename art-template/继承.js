const template = require('art-template');        
const path = require('path');

const views = path.join(__dirname,'views','继承.art');       
const html = template(views,{           
    name:'张三',                       
    age:20,
    content:'<h1>我是一个h1标签</h1>'    //默认情况下不会进行解析                          
})
 
console.log(html);

