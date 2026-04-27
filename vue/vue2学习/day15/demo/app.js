let express = require('express');
const app = express();

app.use(express.json());
app.get('/getStudents',(req,res)=>{
    res.json({
        students:[
            {
                name:'Ram',
                age:20
            },
            {
                name:'Shyam',
                age:21
            }
        ]
    })
})

app.listen(5000,()=>{
    console.log('Server Started');
});