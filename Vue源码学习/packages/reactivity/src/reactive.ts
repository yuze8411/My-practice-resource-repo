import {isObject} from "@vue/shared"
import {ReactiveFlags,mutableHandlers} from "./baseHanlder"

let reactiveMap = new Map()             // 缓存reactice创建的proxy对象，使同一个对象的reactive化后相同。

function createReactiveObject(target){
    if(!isObject(target)){
        console.warn('reactive的参数不是一个对象！')
    }
    if(target[ReactiveFlags.IS_REACTIVE]){          // 当创建的时候，若本身不是proxy对象，并不会调用get方法，若是，则这里可以调用get方法
        return target;
    }
    let exitsProxy = reactiveMap.get(target)        // 缓存，防止重复创建的proxy对象
    if(exitsProxy){
        console.warn('改对象的reactive对象已创建，当前没有创建新的reactive，而是使用缓存的。')
        return exitsProxy;
    }
    let proxy = new Proxy(target,mutableHandlers);
    reactiveMap.set(target,proxy)
    return proxy;
}

export function reactive(target){
    return createReactiveObject(target)
}