const template = require('art-template');        
const path = require('path');
template.defaults.root = path.join(__dirname,'views')       //在这里直接设置模板文件所在的根目录，这样在进行不同模板的渲染的时候就不再需要绝对路径的重复拼接了
template.defaults.extname = '.art'                          //配置模板的默认后缀
const html = template('根目录设置',{           
    name:'张三',                       
    age:20,
    content:'<h1>我是一个h1标签</h1>'    //默认情况下不会进行解析                          
})
 
console.log(html);

