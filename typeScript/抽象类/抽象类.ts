// 抽象类，无法被实例化，里面包含必须被子类实现的抽象方法和普通方法
abstract class worker_salart{
    // 构造方法
    constructor(
        public name:string,
        public age:number,
    ){ }
    // 抽象方法
    abstract calc_salary(work_time:number):number
    // 普通方法
    public say():void{
        console.log(`我叫${this.name},今年${this.age}岁,我是伟大工人阶级的一员`)
    }
}

// 实现抽象类
class person_n1 extends worker_salart{ 
    // 构造方法
    constructor(
        public name:string,     // 当需要添加新的属性时需要把该类的所有属性都写上，但当不需要添加新的属性时，可以省略
        public age:number,      
        public work_time:number
    ){
        super(name,age)     
        this.work_time = work_time
    }
    // 实例化
    calc_salary(work_time:number): number {         // 实现抽象方法
        return work_time * 100
    }
}

class person_n2 extends worker_salart{  
    // 构造方法
    constructor(
        public name:string,     // 当需要添加新的属性时需要把该类的所有属性都写上，但当不需要添加新的属性时，可以省略
        public age:number,      
        public work_time:number
    ){
        super(name,age)     
        this.work_time = work_time
    }
    // 实例化
    calc_salary(work_time:number): number {         // 实现抽象方法
        return work_time * 100 + 5000;
    }
}

let p_n1 = new person_n1('张三',18,22)      // 这里person_n1和person_n2都实现了抽象类worker_salart，但实现的计算工资的方法不一样
let p_n2 = new person_n2('李四',30,22)      // 抽象方法calc_salary在不同的子类中有不同的实现方式，实现不同类具有相同的方法但行为不同
p_n1.say()          
p_n2.say()
console.log(`${p_n1.name}的工资是${p_n1.calc_salary(p_n1.work_time)}元`)
console.log(`${p_n2.name}的工资是${p_n2.calc_salary(p_n2.work_time)}元`)