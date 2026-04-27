var a = 1;
var b = [];
var obj = {
    name: '张三',
    age: 18
};
console.log(obj);
// let strs:string[]
// strs.push('hello')
// console.log(strs)        // 未初始化错误
// 元组 ：值的类型和个数是固定的
var per;
per = ['李四', 20];
per = ['王五', 20, '上海'];
// per = ['王五']     // 报错 少了number类型
// 枚举 ：在一个集合中取值，本质是一个对象
var Color;
(function (Color) {
    Color[Color["red"] = 0] = "red";
    Color[Color["green"] = 1] = "green";
    Color[Color["blue"] = 2] = "blue";
})(Color || (Color = {}));
console.log(Color); // { '0': 'red', '1': 'green', '2': 'blue', red: 0, green: 1, blue: 2 }
console.log(Color.red);
console.log(Color.green);
console.log(Color.blue);
function printColor(c) {
    if (c === Color.red) {
        console.log('红色');
    }
    else if (c === Color.green) {
        console.log('绿色');
    }
    else if (c === Color.blue) {
        console.log('蓝色');
    }
}
printColor(Color.red);
printColor(Color.green);
printColor(Color.blue);
console.log("\u7EA2\u8272" /* Color2.red */);
var shuzi_n = 123;
var sn1 = 'hello';
var sn2 = 123;
var g1 = '男';
var g2 = '女';
var p1 = {
    name: '张三',
    age: 18,
    position: '程序员',
    salary: 5000
    //a:11        // 报错 对象文字可以只指定已知属性，但“a”不在类型“employee”中
};
var f1 = function (a) {
    return 'a'; // 当type定义函数类型时，函数的返回值不是必须严格按照定义的来的。像这里，定义返回void，但实际返回了字符串'a'，也是允许的
};
