let a = 1
let b = []
interface Person {
    name: string,
    age: number
}
let obj: Person = {
    name: '张三',
    age: 18
}
console.log(obj)

// let strs:string[]
// strs.push('hello')
// console.log(strs)        // 未初始化错误

// 元组 ：值的类型和个数是固定的
let per: [string, number, string?]
per = ['李四', 20]
per = ['王五', 20, '上海']
// per = ['王五']     // 报错 少了number类型

// 枚举 ：在一个集合中取值，本质是一个对象
enum Color {
    red,            // 数字枚举，默认从0开始自增
    green,
    blue
}
console.log(Color)      // { '0': 'red', '1': 'green', '2': 'blue', red: 0, green: 1, blue: 2 }
console.log(Color.red)
console.log(Color.green)
console.log(Color.blue)
function printColor(c: Color) {
    if (c === Color.red) {
        console.log('红色')
    } else if (c === Color.green) {
        console.log('绿色')
    } else if (c === Color.blue) {
        console.log('蓝色')
    }
}
printColor(Color.red)
printColor(Color.green)
printColor(Color.blue)
const enum Color2 {
    red = '红色',
    green = '绿色',
    blue = '蓝色'
}
console.log(Color2.red)


// type关键字：
// 一、定义基本类型的别名
type shuzi = number         // 定义number的别名为数字的拼音
let shuzi_n: shuzi = 123
//let shuzi_n2:shuzi = '1'    // 报错 不能将类型“string”分配给类型“shuzi”

// 二、联合类型
type str_num = string | number      // 定义str_num为字符串或数字，联合类型里面的类型也可以是type或interface定义的类型
let sn1: str_num = 'hello'
let sn2: str_num = 123
//let sn3:str_num = true      // 报错 不能将类型“boolean”分配给类型“str_num”
type Gender = '男' | '女'       // 定义Gender为'男'或'女'
let g1: Gender = '男'
let g2: Gender = '女'
//let g3:Gender = '未知'       // 报错 不能将类型“"未知"”分配给类型“Gender”

// 三、交叉类型
type job = {
    position: string,
    salary: number
}
type person = {
    name: string,
    age: number
}
type employee = job & person      // 定义employee为job和person的交叉类型
let p1: employee = {
    name: '张三',
    age: 18,
    position: '程序员',
    salary: 5000
    //a:11        // 报错 对象文字可以只指定已知属性，但“a”不在类型“employee”中
}


// 一种特殊情况
type fun = (a: number) => void
let f1: fun = function (a: number) {
    return 'a'          // 当type定义函数类型时，函数的返回值不是必须严格按照定义的来的。像这里，定义返回void，但实际返回了字符串'a'，也是允许的
}