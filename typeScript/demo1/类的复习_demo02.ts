// 原生类：
class Person_class{
    name:string
    age:number
    constructor(name:string,age:number){        // 构造函数，参数也要进行类型的定义
        this.name = name
        this.age = age
    }
    say(){
        console.log(`我叫${this.name},今年${this.age}岁`)
    }
}

let per_a = new Person_class('张三',18)
per_a.say()

// 类的继承：
class worker_class extends Person_class{
    salary:number
    constructor(name:string,age:number,salary:number){
        super(name,age)
        this.salary = salary
    }
    work(){
        console.log(`我叫${this.name},今年${this.age}岁,我的工资是${this.salary}元`)
    }
    say(){
        console.log(`我是一个工人，我叫${this.name},今年${this.age}岁`)     // 方法的重写
    }
}
let per_b = new worker_class('张三',18,5000)
per_b.say()     // 调用父类的方法
per_b.work()





