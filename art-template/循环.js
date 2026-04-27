const template = require('art-template');        
const path = require('path');

const views = path.join(__dirname,'views','循环.art');       
const html = template(views,{           
   users:[
            {
                name:'张三',
                age:18
            },
            {
                name:'李四',
                age:30
            },
            {
                name:'王五',
                age:14
            }
        ],
    apples:[
        
    ]            
})

console.log(html);

