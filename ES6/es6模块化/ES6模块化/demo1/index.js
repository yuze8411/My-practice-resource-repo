//import * as a from './a.js'    //通过import导入，万能导入，不管是分别导出、统一导出、默认导出的内容都可以引入
import {sex as gender,height} from './a.js'  //通过import导入，命名按需导入，只能引入分别导出和统一导出的内容，不能引入默认导出的内容
        //可以使用as语法为变量重命名
import './log.js'    //通过import导入，只执行模块代码，不导入任何值
import a from './a.js'  //通过import导入，默认导入，只能引入默认导出的内容,可以直接导入默认内容的值，而不是default对象

//命名导入和默认导入可以同时使用

// import b,{sex as gender,height} from './a.js'       //混合导入

// console.log(gender)
// console.log(height)

console.log(a)
/*
在浏览器里面使用Es6的模块化:
    1.通过<script>标签引入js文件时,需要添加属性type="module"（要启动服务）

直接在nodejs里面使用Es6的模块化:
    1.在package.json中设置"type":"module"
    2.把.js改成.mjs

*/ 

const btn = document.getElementById('btn')
btn.onclick =async ()=>{
    let stu = await import('./b.js')            //动态导入,返回一个promise对象
    console.log(stu)
}