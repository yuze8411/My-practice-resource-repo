let bExports = require('./b');      //加载b.js文件并执行，同时及返回一个接口对象，该对象里面可以加b.js的成员
console.log(bExports.age);
console.log(bExports.add(18,22));