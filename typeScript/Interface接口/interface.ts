// 接口：定义一组规范，用于规范实现改接口的类、对象、函数


// 定义类的结构
// 里面只有抽象方法，没有以实现的普通方法
interface base_person{
    name:string,
    age:number
}
interface base_person{          // 当接口重名时会自动合并
    self_introduction():void
}
interface work_person{
    workAction():void
}
interface person extends base_person,work_person{       // 接口继承，可以继承多个接口，这里继承了base_person和work_person
    work_name:string
}
class Person implements person{ 
    constructor(
        public name:string,
        public age:number,
        public work_name:string
    ){ }
    self_introduction(){
        console.log(`我叫${this.name},今年${this.age}岁，工作是${this.work_name}`)
    }
    workAction(){
        console.log(`${this.name}正在工作`)
    }
}
let p = new Person('张三',18,'程序员')
p.self_introduction()
p.workAction()


// 定义对象的结构
interface person_obj{
    readonly name:string,       // 只读
    age?:number,
    self_introduction():void,
    workAction():void
}
// type person_obj = {         // 对象类型
//     name:string,
//     age?:number,
//     self_introduction():void,
//     workAction():void
// }
let ImplPersonObj:person_obj = {        // 对象实现接口,这里定义对象的结构时使用interface和使用type定义的结构是一样的
    name:'张三',
    age:18,
    self_introduction(){
        console.log(`我叫${this.name},今年${this.age}岁`)
    },
    workAction(){
        console.log(`${this.name}正在工作`)
    },
    // work_name:'程序员'      // 报错 对象不能多出接口没有的属性
}
// ImplPersonObj.name = '李四'      // 报错 只读属性不能修改


// 接口定义函数的结构
interface fun{
    (name:string,isLike:boolean):void
}
let myFun:fun = function(name:string,isLike:boolean):void{
    console.log(`我叫${name},我${isLike?'喜欢':'不喜欢'}TypeScript`)
}
myFun('张三',true)
myFun('李四',false)

/*
接口和type的区别：
1.接口可以定义类的结构，type不可以
2.接口可以被类实现，type不可以
3.接口可以被继承，type不可以
4.接口可以重复定义会自动合并，type不可以
5.type更灵活，可以定义联合类型、基本类型的别名等
在实现对象的结构时，接口和type是一样的，可以互换使用，但接口更适合定义复杂的对象结构，type更适合定义简单对象结构

*/