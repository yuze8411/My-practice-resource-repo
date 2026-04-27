const template = require('art-template');        
const path = require('path');

const views = path.join(__dirname,'views','自定义变量.art');     
template.defaults.imports.add = function(x,y){      //template.defaults.imports.变量名 = 变量值 的形式向模板中导入变量，用于进行模板的配置
    return x+y; 
}  
const html = template(views,{           
    name:'张三',                       
    age:20             
})

console.log(html);

