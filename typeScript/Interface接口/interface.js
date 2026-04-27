// 接口：定义一组规范，用于规范实现改接口的类、对象、函数
var Person = /** @class */ (function () {
    function Person(name, age, work_name) {
        this.name = name;
        this.age = age;
        this.work_name = work_name;
    }
    Person.prototype.self_introduction = function () {
        console.log("\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81\uFF0C\u5DE5\u4F5C\u662F").concat(this.work_name));
    };
    Person.prototype.workAction = function () {
        console.log("".concat(this.name, "\u6B63\u5728\u5DE5\u4F5C"));
    };
    return Person;
}());
var p = new Person('张三', 18, '程序员');
p.self_introduction();
p.workAction();
// type person_obj = {         // 对象类型
//     name:string,
//     age?:number,
//     self_introduction():void,
//     workAction():void
// }
var ImplPersonObj = {
    name: '张三',
    age: 18,
    self_introduction: function () {
        console.log("\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81"));
    },
    workAction: function () {
        console.log("".concat(this.name, "\u6B63\u5728\u5DE5\u4F5C"));
    },
    // work_name:'程序员'      // 报错 对象不能多出接口没有的属性
};
var myFun = function (name, isLike) {
    console.log("\u6211\u53EB".concat(name, ",\u6211").concat(isLike ? '喜欢' : '不喜欢', "TypeScript"));
};
myFun('张三', true);
myFun('李四', false);
/*
接口和type的区别：
1.接口可以定义类的结构，type不可以
2.接口可以被类实现，type不可以
3.接口可以被继承，type不可以
4.接口可以重复定义会自动合并，type不可以
5.type更灵活，可以定义联合类型、基本类型的别名等
在实现对象的结构时，接口和type是一样的，可以互换使用，但接口更适合定义复杂的对象结构，type更适合定义简单对象结构

*/ 
