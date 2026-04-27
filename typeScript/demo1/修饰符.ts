// 修饰符
    // public：公有，默认的，类内、子类、类外都可以访问
class Person {
    public name: string;
    public age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    public say() {
        console.log(`我叫${this.name},今年${this.age}岁`);      // 类内可以访问
    }
}

let p = new Person('张三', 18);     
p.say();
console.log(p.name);      // 类外可以访问


    // private：私有，类内可以访问，子类、类外不可以访问
class student {
    private name: string;
    private age:number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    public study() {
        console.log(`${this.name}正在学习`);      // 类内可以访问
    }
}
let s = new student('张三', 18);
console.log(s.name);    // 报错 类外不可以访问
s.study();


    // protected：受保护的，类内、子类可以访问，类外不可以访问
class teacher {
    protected name: string;
    protected age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    public work() {
        console.log(`${this.name}正在工作`);      // 类内可以访问
    }
}
class mathTeacher extends teacher {
    public teach() {
        console.log(`${this.name}正在教数学`);      // 子类可以访问
    }   
}
let t = new mathTeacher('李四', 30);
t.teach();
console.log(t.name);    // 报错 类外不可以访问


// constructor参数简写(借助修饰符)
class person2 {
    constructor(public name: string, private age: number) { }   // 不用在前面声明属性，同时在构造函数里面不用赋值
}
let p2 = new person2('王五', 25);
console.log(p2.name);      // 类外可以访问


// readonly：只读属性，可以在声明时或构造函数里赋值，之后不能修改
class car {
    public readonly brand: string
    constructor(brand: string) { 
        this.brand = brand;
    }
}
let c = new car('宝马');
console.log(c.brand);
// c.brand = '奥迪'      // 报错 只读属性不能修改