# webpack5 高级使用
    目的在于进一步优化webpack配置，提高开发效率

#### source-map
```
在开发模式下js、css文件会生产在一起，且js代码是经过编译后的，很难看懂，出现错误就无法快速找到错误位置，因此需要配置source-map
    source-map通过设置devtool来创建source-map
        值：source-map | cheap-module-source-map | eval-source-map | cheap-module-eval-source-map | hidden-source-map | nosources-source-map | cheap-source-map | cheap-module-cheap-source-map
        开发模式使用：cheap-module-source-map   只生成行映射，编译速度更快
        生产模式使用：source-map 
```