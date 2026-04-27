// 泛型：在定义函数、类、接口时，可以使用占位符来表示类型，使用时再指定具体的类型
// 泛型函数
function con<T>(val1:T,val2:T,val3:boolean):T{
    if(val3){
        return val1
    }else{
        return val1
    }
}
con<number>(1,2,true)

// 泛型接口
interface aPerson<T>{
    name:string,
    age:number,
    a:T
}
const person:aPerson<number> = {
    name:'张三',
    age:18,
    a:1
}
const person2:aPerson<string> = {
    name:'张三',
    age:18,
    a:'a'
}

let a = 'hello'
type b = 'hello'|'world'
let c:b = a as 'hello'
console.log(c)

// 泛型约束
    // 普用约束
interface length{
    name:string,
    length:number
}
function getLength<T extends length>(val:T):string{
    return val.name
}
getLength({name:'张三',length:1,a:1})           // name和length属性约束必须有
    // 交集约束
interface a1{
    name:string
}
interface a2{
    age:number
}
function fn1<T extends a1&a2>(obj:T){
    return obj
}
fn1({name:'1',age:1})           // obj参数必须同时具备交集规定的两个属性

    // 使用：约束参数为一个对象类型的
function fn2<T extends object>(obj:T):T{
    return obj
}
fn2(1)      // 报错，参数类型不是预定的对象
fn2({name:'1'})         // 符合要求

    // 使用：约束参数为一个类类型的
class User {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  sayHello() {
    return `Hello, ${this.name}`;
  }
}
// 约束T是User的实例类型
function callHello<T extends User>(user: T): string {
  return user.sayHello(); // 安全：T一定有sayHello方法
}

callHello(new User("周八")); // ✅ 返回"Hello, 周八"