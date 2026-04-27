const template = require('art-template');        
const path = require('path');

const views = path.join(__dirname,'views','子模版复用.html');       
const html = template(views,{           
    message:18           
})

console.log(html);

