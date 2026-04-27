let express = require('express');
const app = express();

app.use(express.json());
app.get('/getCars',(req,res)=>{
    res.json({
        students:[
            {
                name:'奔驰'
            },
            {
                name:'小米su7'
            }
        ]
    })
})

app.listen(5001,()=>{
    console.log('Server Started');
});