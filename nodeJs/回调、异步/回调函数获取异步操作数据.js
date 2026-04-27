function require(){
    setTimeout(() => {
        let data = 123;     //之时如果想获取定时器里面的data数据，就必须使用回调函数获取
    }, 1000);
}

function require2(callback){        //这里主要是用来处理数据的，交互功能交给回调函数来做
    setTimeout(() => {
        let data = 123;
        callback(data);    
    }, 1000);
}
require2(function(data){
    console.log(data);
})