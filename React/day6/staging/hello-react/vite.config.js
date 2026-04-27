import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 匹配所有以 /api 开头的请求，转发到目标服务器
      '/api': {
        target: 'http://localhost:3000', // 后端真实接口地址
        changeOrigin: true, // 关键：修改请求头的 Origin 为目标地址，解决后端跨域验证
        rewrite: (path) => path.replace(/^\/api/, ''), // 可选：路径重写（如前端/api/get → 后端/get）
        // 可选：关闭https证书验证（后端是https且为自签证书时用）
        // secure: false,
        // 可选：开启websocket代理
        // ws: true,
      },
      // 多域名代理：匹配 /admin 开头的请求，转发到另一个后端
      '/admin': {
        target: 'http://192.168.1.100:8080',
        changeOrigin: true,
      }
    }
  }
})
// vite原生配置代理跨域


//CRA 项目中使用proxy代理跨域
// package.json
// "proxy":"http://localhost:3000"  //匹配所有未匹配到的请求，转发到目标服务器
// 是否支持多域名代理？不支持。
// 他是基于http-proxy-middleware实现的，支持自定义配置代理。


//复杂场景方案：http-proxy-middleware 自定义代理
// import { createProxyMiddleware } from 'http-proxy-middleware'
// app.use('/api', createProxyMiddleware({
//     target: 'http://localhost:3000',
//     changeOrigin: true,
//     pathRewrite: {
//         '^/api': ''
//     }
// }))