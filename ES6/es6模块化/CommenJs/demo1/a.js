let name = '张三'
let age = 20
function sayHello(){
    console.log('hello')
}
function sayGoodbye(){
    console.log('goodbye')
}

console.log('a.js被加载了')

exports.name = name
exports.age = age
exports.sayHello = sayHello
exports.sayGoodbye = sayGoodbye
module.exports.test = 'test a.js'