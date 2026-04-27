// 打包配置文件
import minimist from 'minimist'
import { createRequire } from 'module'
import { resolve,dirname } from 'path'
import { fileURLToPath } from 'url'
import esbuild from 'esbuild'

const args = minimist(process.argv.slice(2))
/**
 * process.argv会把命令行参数解析成对象，例如：
 * node scripts/dev.js reactivity -f esm
 * 解析为：
 * [
    'D:\\node.exe',
    'D:\\网页项目包\\Vue源码学习\\scripts\\dev.js',
    'reactivity',
    '-f',
    'esm'
   ],
   经过上述代码处理后变成：
   { _: [ 'reactivity' ], f: 'esm' }
 */

const target = args._[0] || "reactivity"           // 打包哪个项目
const format = args.f || "iife"              // 打包后的模块化规范

// 解析当前文件路径，获取当前文件所在目录的绝对路径
const __filename = fileURLToPath(import.meta.url)           // 获取当前文件的绝对路径
const __dirname = dirname(__filename)                       // 获取当前文件所在的目录的绝对路径
/**
 * import.meta.url file:///D:/%E7%BD%91%E9%A1%B5%E9%A1%B9%E7%9B%AE%E5%8C%85/Vue%E6%BA%90%E7%A0%81%E5%AD%A6%E4%B9%A0/scripts/dev.js
   __filename D:\网页项目包\Vue源码学习\scripts\dev.js
   __dirname D:\网页项目包\Vue源码学习\scripts
 */
const require = createRequire(import.meta.url)                       // 创建一个 require 函数

const entry = resolve(__dirname, `../packages/${target}/src/index.ts`)               // 获取要打包的项目的绝对路径
const pkg = require(`../packages/${target}/package.json`)       // 获取要打包的项目的 package.json 文件内容

esbuild.context({
    entryPoints:[entry],        // 入口文件
    outfile:resolve(__dirname,`../packages/${target}/dist/${target}.${format}.js`),     // 输出位置
    bundle:true,        // 是否打包依赖
    format:format,        // 打包后的模块化规范
    sourcemap:true,      // 是否生成 source map，方便调试
    platform:"browser",   // 运行环境
    globalName:pkg.buildOptions?.name
})
.then((ctx)=>{
    console.log("打包成功")
    return ctx.watch()
})
