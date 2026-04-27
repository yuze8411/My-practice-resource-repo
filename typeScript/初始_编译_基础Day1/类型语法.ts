let a:string = '我是集集堡'
let b:unknown = '我是集集堡2'
if(typeof b === 'string'){      // 类型判断
    a = b
}
a = b as string         // 断言
a = <string>b
enum arr {
    a = 1,
    b = 2
}
let a2 = document.getElementById('app')
a2.onclick = function(e){
    e.stopPropagation
}