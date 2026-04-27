interface fish{
    swim:()=>void
}
interface bird{
    fly:()=>void
}

function isFish1(pet:fish|bird):boolean{
    return (pet as fish).swim!==undefined
}
function isFish2(pet:fish|bird):pet is fish{        // 类型谓词
    return (pet as fish).swim!==undefined
}

let pet1:fish|bird={
    swim:()=>{
        console.log('我会游泳')
    }
}
console.log(isFish1(pet1))
console.log(isFish2(pet1))

if(isFish1(pet1)){          // 普通的类型保护,不能缩小联合类型
    pet1.swim()         // 报错,因为pet1的类型还是fish|bird,不能确定是fish类型,使用swim方法会报错
}else{
    pet1.fly()
}

if(isFish2(pet1)){          // 类型谓词,可以缩小联合类型
    pet1.swim()         // 使用类型谓词后,pet1的类型被缩小为fish类型,可以使用swim方法：上下文类型推断
}else{
    pet1.fly()
}

// 类型守卫
/*
    由类型断言和类型谓词组成
    类型断言:as，用于变量或表达式的类型强制转换
    类型谓词:pet is fish，不直接设置类型，通过函数的返回值的boolen值来进行期望返回值的类型
*/