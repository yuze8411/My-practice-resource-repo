var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// 修饰符
// public：公有，默认的，类内、子类、类外都可以访问
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.say = function () {
        console.log("\u6211\u53EB".concat(this.name, ",\u4ECA\u5E74").concat(this.age, "\u5C81")); // 类内可以访问
    };
    return Person;
}());
var p = new Person('张三', 18);
p.say();
console.log(p.name); // 类外可以访问
// private：私有，类内可以访问，子类、类外不可以访问
var student = /** @class */ (function () {
    function student(name, age) {
        this.name = name;
        this.age = age;
    }
    student.prototype.study = function () {
        console.log("".concat(this.name, "\u6B63\u5728\u5B66\u4E60")); // 类内可以访问
    };
    return student;
}());
var s = new student('张三', 18);
console.log(s.name); // 报错 类外不可以访问
s.study();
// protected：受保护的，类内、子类可以访问，类外不可以访问
var teacher = /** @class */ (function () {
    function teacher(name, age) {
        this.name = name;
        this.age = age;
    }
    teacher.prototype.work = function () {
        console.log("".concat(this.name, "\u6B63\u5728\u5DE5\u4F5C")); // 类内可以访问
    };
    return teacher;
}());
var mathTeacher = /** @class */ (function (_super) {
    __extends(mathTeacher, _super);
    function mathTeacher() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    mathTeacher.prototype.teach = function () {
        console.log("".concat(this.name, "\u6B63\u5728\u6559\u6570\u5B66")); // 子类可以访问
    };
    return mathTeacher;
}(teacher));
var t = new mathTeacher('李四', 30);
t.teach();
console.log(t.name); // 报错 类外不可以访问
// constructor参数简写(借助修饰符)
var person2 = /** @class */ (function () {
    function person2(name, age) {
        this.name = name;
        this.age = age;
    } // 不用在前面声明属性，同时在构造函数里面不用赋值
    return person2;
}());
var p2 = new person2('王五', 25);
console.log(p2.name); // 类外可以访问
