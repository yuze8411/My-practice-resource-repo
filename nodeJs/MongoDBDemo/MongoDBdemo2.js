const mongoose = require('mongoose')

mongoose.connect('mongodb://127.0.0.1:27017/test')          //连接本地的test数据库

const Schema = mongoose.Schema       //schema是格式的意思，这里创建一个schema对象，之后可以永该对象来创建集合里面文档对象的格式

//设计集合结构
var userSchema = new Schema({     //设计用户信息的集合(文档)结构
    name:{
        type:String,        //类型
        required:true,       //表示在一个用户对象里面必须记录name这个属性
    },
    age:{
        type:Number,
        required:true
    },
    gender:{
        type:Number,
        enum:[0,1],          //表示性别只能为0或1
        default:0            //默认为0
    }
})

//将集合结构发布为模型，即确定结构
let user = mongoose.model('User',userSchema)     //第一个参数表示集合名称,会自动转成小写复数的形式即users，第二个参数表示集合结构——架构，返回值为一个模型构造函数
        //使用模块时可以导出模块构造函数
//使用模型构造函数user操作users集合数据
    //1、新增数据
let user1 = new user({      //创建一个user实例
    name:'李四',
    age:18
})
user1.save()                        //返回一个promise对象，使用promise来处理结果
.then(()=>{
    console.log('保存成功')
})           
.catch(()=>{
    console.log('保存失败')
})

    //2、查询
user.find()         //查询所有user模型构造函数对应的集合的数据，查询成功返回集合数组
.then(users=>{
    console.log(users+'-----------------')
})
.catch(err=>{
    console.log('查询失败')
})

user.find({name:'张三'})         //查询所有user模型构造函数对应的集合的数据中name为张三的，查询成功返回集合数组
.then(users=>{
    console.log(users)
})
.catch(err=>{
    console.log('查询失败')
})

user.findOne({name:'张三'})         //查找第一个name为张三的用户
.then(users=>{
    console.log(users)
})
.catch(err=>{
    console.log('查询失败')
})

user.findById("")
.then(()=>{

})
    //3、删除
user.deleteOne({name:'张三'})       //删除一个数据
.then(result=>{
    console.log(result)
})
.catch(err=>{
    console.log('删除失败')
})

user.deleteMany({name:'张三'})      //删除多个数据
.then(result=>{
    console.log(result)
})
.catch(err=>{
    console.log('删除失败')
})

user.findByIdAndDelete('684d72daf38a9b3ad16b3e3c')
.then(deletedUser => {
    if (deletedUser) {
      console.log('已删除用户:', deletedUser);
    } else {
      console.log('未找到匹配的用户');
    }
  })
.catch(err => {
    console.error('删除失败:', err);
});

    //4、更新数据
user.findByIdAndUpdate(
  '684d78f9c195bfaef7e147e2', // 文档 ID
  { age: 22, name: '李四' },    // 更新内容
  { new: true }                // 选项：返回更新后的文档（默认返回更新前的）
)
  .then(updatedUser => {
    console.log('更新后的用户:', updatedUser);
  })
  .catch(err => {
    console.error('更新失败:', err);
  });

  module.exports = user;