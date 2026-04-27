// 泛型：在定义函数、类、接口时，可以使用占位符来表示类型，使用时再指定具体的类型
// 泛型函数
function con(val1, val2, val3) {
    if (val3) {
        return val1;
    }
    else {
        return val1;
    }
}
con(1, 2, true);
var person = {
    name: '张三',
    age: 18,
    a: 1
};
var person2 = {
    name: '张三',
    age: 18,
    a: 'a'
};
var a = 'hello';
var c = a;
console.log(c);


// 泛型约束
