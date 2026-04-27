const mongoose = require('mongoose');           //引包
mongoose.connect('mongodb://127.0.0.1:27017/test');     //连接Mongodb的test数据库

const Cat = mongoose.model('Cat', { name: String });        //创建一个模型，就是设计数据库，‘cat’为表名(集合名)，第二个参数为数据结构

const kitty = new Cat({ name: 'Zildjian' });        //实例化以一个

kitty.save().then(() => console.log('meow'));       //持久化保存kitty实例
