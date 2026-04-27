// import {isObject} from '@vue/shared'    

// console.log(isObject({}))

/*这里想从shared包中引入isObject函数，使用路径别名@vue/shared
    需要在tsconfig.json中进行路径配置
    使可以使用模块路径别名来引入模块
*/

// 需要被打包的内容需要暴漏，具体是使用哪个模块，需要使用export，esbuilde的入口文件，当解析到这里的时候会看这个入口文件里面都使用了那些文件，然后对使用的文件也进行打包
export * from './effect'
export * from './reactive'


