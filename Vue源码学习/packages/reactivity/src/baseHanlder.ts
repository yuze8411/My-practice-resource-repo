// 这里用来存放proxy的getter和setter方法的基本配置项

export enum ReactiveFlags {        // 这个是一个简单标识，内容值随意
    IS_REACTIVE = "__v_isReactive"
}

export const mutableHandlers: ProxyHandler<any> = {
    get(target,proto,recevier){
        if(proto == ReactiveFlags.IS_REACTIVE){             // 若对象调用get访问了ReactiveFlags.IS_REACTIVE属性，则证明其一定是一个proxy对象了，返回true即可
            return true;
        }
        console.log("get",proto)
        return Reflect.get(target,proto,recevier);          // 第三个参数保证当前的key里面若使用了proxy的属性，也能触发getter，而不是去target里面寻找
    },
    set(target,proto,value,recevier){
        return Reflect.set(target,proto,value,recevier);
    }
}