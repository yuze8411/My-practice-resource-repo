"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let a = '我是集集堡';
let b = '我是集集堡2';
if (typeof b === 'string') { // 类型判断
    a = b;
}
a = b; // 断言
a = b;
var arr;
(function (arr) {
    arr[arr["a"] = 1] = "a";
    arr[arr["b"] = 2] = "b";
})(arr || (arr = {}));
