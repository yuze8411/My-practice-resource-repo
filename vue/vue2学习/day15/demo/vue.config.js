const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // devServer:{
  //   proxy:'http://127.0.0.1:5000'
  // }
  devServer:{
    proxy:{
      'Students':{
        target:'http://127.0.0.1:5000',
        ws:true,
        pathRewrite:{'^/Students':''},
        changeOrigin:true
      },
      'Cars':{
        target:'http://127.0.0.1:5001',
        ws:true,
        pathRewrite:{'^/Cars':''},
        changeOrigin:true
      }
    }
  }
})
