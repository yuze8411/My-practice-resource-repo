// export let name = '张三'                //通过export分别导出
// export let age = 20
// export function sayHello(){
//     console.log('hello')
// }

let sex = '男'
let height = 180

export {sex,height}                       //通过export统一导出，注意{}不是对象，是语法

console.log('a.js被加载了')
function sayGoodbye(){
    console.log('goodbye')
}

export default {sayGoodbye}   //默认导出，后面为一个数值，可以是一个对象