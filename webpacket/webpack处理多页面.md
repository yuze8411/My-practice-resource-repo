```
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

// 页面入口配置
const pages = [
  {
    name: 'home',
    title: '首页'
  },
  {
    name: 'about',
    title: '关于我们'
  },
  {
    name: 'contact',
    title: '联系我们'
  }
];

module.exports = {
  // 多入口配置
  entry: pages.reduce((config, page) => {
    config[page.name] = path.resolve(__dirname, `src/pages/${page.name}/index.js`);
    return config;
  }, {}),
  
  output: {
    path: path.resolve(__dirname, 'dist'),
    // 输出文件名，[name]会被替换为入口名称
    filename: 'js/[name].[contenthash:8].js'
  },
  
  plugins: [
    // 每次构建前清理dist目录
    new CleanWebpackPlugin(),
    // 为每个页面生成HTML
    ...pages.map(page => new HtmlWebpackPlugin({
      // 输出的HTML文件名
      filename: `${page.name}/index.html`,
      // 入口chunk，与entry中的key对应
      chunks: [page.name],
      // HTML模板路径
      template: path.resolve(__dirname, `src/pages/${page.name}/index.html`),
      // HTML标题
      title: page.title,
      // 压缩HTML
      minify: {
        collapseWhitespace: true,
        removeComments: true
      }
    }))
  ],
  
  module: {
    rules: [
      // 处理CSS
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      },
      // 处理图片
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'images/[hash][ext][query]'
        }
      },
      // 处理字体
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'fonts/[hash][ext][query]'
        }
      }
    ]
  },
  
  mode: 'production'
};
```

```
项目结构
project-root/
├── src/
│   ├── pages/               # 存放各个页面的文件夹
│   │   ├── home/            # 首页
│   │   │   ├── index.js     # 首页入口文件
│   │   │   └── index.html   # 首页HTML模板
│   │   ├── about/           # 关于页
│   │   │   ├── index.js     # 关于页入口文件
│   │   │   └── index.html   # 关于页HTML模板
│   │   └── contact/         # 联系页
│   │       ├── index.js
│   │       └── index.html
│   ├── common/              # 公共资源
│   │   ├── js/              # 公共JS
│   │   ├── css/             # 公共CSS
│   │   └── images/          # 图片资源
│   └── components/          # 可复用组件
├── dist/                    # 打包输出目录
├── webpack.config.js        # Webpack配置文件
└── package.json
```