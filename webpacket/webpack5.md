---
title: webpack5博客
tags: [webpack5, 前端]
categories: 前端开发
comments: true
toc: true
---

# 基本命令
```
    npm init -y     // 初始化项目
    npm i webpack webpack-cli -D    // 安装webpack
    npx webpack ./src/main.js --mode=development        // 运行webpack,开发环境，main.jss 入口文件,打包后生成dist目录下的main.js文件
    npx webpack ./src/main.js --mode=production        // 运行webpack,生产环境
```

# 注意事项
```
    - 默认情况下无法处理样式
    - 需要有入口文件

```

# 配置文件
` 配置文件：webpack.config.js , 位于项目根目录下 `
1. entry 入口
    提示webpack从哪个文件开始打包
    ```
        entry:'./src/main.js'       // 入口文件，相对路径
        entry:{
            name1:'./src/main.js',
            name2:'./src/main.js'
        }
    ```
2. output 出口
    提示webpack打包完的文件输出到哪里去，如何命名等
    ```
        output:{
            path:path.resolve(__dirname,'dist'),        //绝对路径
            filename:'[name].js'
        }
    ```
3. loader 加载器
    webpack本身只能js 核心功能是打包，但是只能打包js文件，其他文件需要借助loader进行打包
    ```
        module:{                //loader的配置
            rules:[

            ]
        }

        对于js资源，直接可以进行打包处理
        对于css资源，需要借助css-loader进行打包处理(所有的资源都需要放到main.js中保证可以进行打包处理)
    ```
4. plugins 插件
    拓展webpack的功能
    ```
        plugins:[                 //插件的配置

        ]
    ```
5. mode 模式
    development 开发模式
    production 生产模式
    ```
        mode:'development'        //开发模式
        mode:'production'        //生产模式
    ```

配置后运行指令为：npx webpack 即可

## 资源配置处理：


### 进一步处理js资源:
    正常情况下webpack处理js文件只能处理es6部分，对于箭头函数语法无法处理
    解决方案：
        - babel 处理js兼容性
        - Eslint 处理代码格式不同
    先完成Eslint在完成babel

##### eslint 配置文件
```
eslint是一种可组装（可自由配置）的js和jsx代码检查工具
我们使用Eslint关键是写Eslint配置文件，里面写上各种*rules*规则，将来运行Eslint时就会以写的规则对代码进行检查

1. 配置文件        
    - .eslintrc
    - .eslintrc.js
    - .eslintrc.json
    - package.json 中 eslintConfig 配置，不需要创建文件

2. .eslintrc.js文件配置
    module.exports = {
        // 解析选项
        parserOptions: {
            ecmaVersion: 6,     //es6   
            sourceType: 'module',       // Es模块化
            ecmaFeatures: {
                jsx: true       // 如果是React项目，需要配置jsx
            }
        },
        // 具体的检查规则
            可选值：0, 1, 2/ off, warn, error
            0: 关闭规则
            1: 警告
            2: 错误
        rules: {
            semi: 2,    // 禁止
        },
        //继承其它规则，即其它人写好的规则，这里直接继承
        extends: [
            Eslin官方规则：eslint:recommended
            Vue Cli 官方规则：plugin:vue/essential
            使用；extends: ['eslint:recommended']
                继承后仍可以配置rules，重复部分以用户定义为主
        ],
        //https：//eslint.bootcss.com/docs/user-guide/configuring
    }

最新版采用es6语法扁平模式：
    export default
```
##### eslint 安装和使用
```
安装：
    npm install eslint-webpack-plugin eslint --save-dev

使用：
    eslint属于插件，需要引用才能使用
    且所有插件都是new 的调用
    const ESLintPlugin = require('eslint-webpack-plugin');
    module.exports = {
        plugins: [new ESLintPlugin(options)],
    };
    options: {
        context : path.resolve(__dirname, 'src'),       //只检查src目录下的文件
        
    }

最新版安装 ：
    npm init @eslint/config@latest      // 安装和配置eslint

最新版使用 ：
    import js from "@eslint/js";
    import globals from "globals";
    import { defineConfig } from "eslint/config";

    export default defineConfig([
    { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
    { files: ["**/*.js"], languageOptions: { sourceType: "script" } },
    {
        rules:{
            "no-ternary" : 'error'
        }
    }
    ]);
运行：
    npx eslint yourfile.js 
    也可搭配vscode里面的eslint插件使用,可以配置规则后直接提示错误
```
[eslint官方文档rules](https://eslint.nodejs.cn/docs/latest/rules)

##### babel 配置文件
babel主要用于将es6语法转换成向后兼容的js语法

```
配置文件写法：
    - babel.config.js
    - babel.config.json
    - .babelrc
    - .babelrc.js
    - .babelrc.json
    - package.json 中 babel 配置，不需要创建文件

presets 预设
预设：就是一组babel插件，拓展babel功能
     - @babel/preset-env   兼容性处理
     - @babel/preset-react  react
     - @babel/preset-typescript  ts

    module.exports = {
        presets: [                // 预设，使webpack能够编译es6的语法
            '@babel/preset-env'
        ]
    }
安装：npm install -D babel-loader @babel/core @babel/preset-env
```

### 进一步处理html资源，使其能自动引入js文件

##### 使用HtmlWebpackPlugin插件
```
会自动引入对应入口文件的所有js文件

安装：npm install --save-dev html-webpack-plugin

配置：
const HtmlWebpackPlugin = require('html-webpack-plugin');
plugins: [new HtmlWebpackPlugin()],

```

## 开发服务器自动化(类似nodemon)
```
安装：npm install --save webpack-dev-server

配置：devServer: {
    host:"localhost",
    port:"3000",
    open:true,      //是否自动打开浏览器
},

打包指令不再是 npx webpack , 而是 npx webpack serve
*且不再产生dist目录*
```


# 生产环境
需要配置两个文件：
    webpack.dev.js  开发环境配置
    启用指令  npx webpack serve --config ./config/webpack.dev.js
    webpack.prod.js 生产环境配置
    启用指令  npx webpack --config ./config/webpack.prod.js

```
    生产模式不需要devServer
    可以在package.json中添加scripts用于快速启动
    "scripts": {
        "start": "npm run dev",
        "dev": "webpack serve --config ./config/webpack.dev.js",
        "build": "webpack --config ./config/webpack.prod.js"
    },
```

### 生产环境配置
##### css单独抽离
```
正常情况下css会与js一起打包，但是css样式会因为js的加载顺序导致样式错乱
应该使单独使css文件提取出来，使用link标签引入
需要用：mini-css-extract-plugin插件
    安装：npm install --save-dev mini-css-extract-plugin
    引入：const MiniCssExtractPlugin = require("mini-css-extract-plugin");
    注意：不能使用style-loader,全部替换成 MiniCssExtractPlugin.loader
            style-loader会动态创建style标签，将css样式插入到head标签中
    配置：filename: '[name].css'
          
```
##### css样式兼容性处理
```
使用postcss-loader加载器处理
    安装：npm i postcss-loader postcss postcss-preset-env -D
    配置：
        webpack.prod.js里面的配置:
        {
            loader:'postcss-loader',
            options:{
                postcssOptions:{
                    plugins:[
                        'postcss-preset-env'
                    ]
                }
            }
        }
        要放到css-loader后面,scss-loader前面

        package.json中添加：
        "browserslist": [
            "last 2 versions",      //兼容最近两个版本
            ">1%",          //兼容全球超过1%的浏览器
            "not dead"          //兼容全球不处于“死亡”状态的浏览器
        ]
```
##### css压缩
```
安装：npm install css-minimizer-webpack-plugin --save-dev
插件配置：new CssMinimizerPlugin(),
```