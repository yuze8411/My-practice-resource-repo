var onmessage=function(event){
    var number = event.data;
    console.log('分线程从主线程接收过来的数据：'+number);
    postMessage(number*5);
}