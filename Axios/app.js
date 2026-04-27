let express = require('express');

let app = express();
app.engine('html',require('express-art-template'))
app.get('/',function(req,res){
    res.render('demo.html')
})
app.get('/posts',(req,res)=>{
    console.log(req.url)
    console.log(req.query)
    res.json({
        dwad:'dwawd'
    })
})

app.listen(3000,function(){
    console.log('running..')
})
