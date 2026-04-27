//生产环境下
//启动: npx webpack --config ./config/webpack.prod.js

const path = require('path')
const ESLintPlugin = require('eslint-webpack-plugin');      //引入eslint
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');

const pages = [
    {
        name: 'index1',
        title:'index1'
    },
    {
        name: 'index2',
        title:'index2'
    }
]

module.exports = {
    entry: pages.reduce((config, page) => {
        config[page.name] = `./src/${page.name}.js`; //对象，key为入口文件名，value为入口文件路径,相对于根目录
        return config;
    }, {}),
    output: {
        filename: 'js/[name].js',        // 入口文件打包后的文件名.[name]占位符，用于提取entry里面规定的文件名
        path: path.resolve(__dirname, '../dist'),
        clean: true,        //自动清空上次打包结果
    },
    module: {       //loader配置
        rules: [
            {
                test: /\.css$/i,        //只检测.css结尾的文件
                use: [
                    MiniCssExtractPlugin.loader,     //将css插入到head的style标签中,在js里面的引入的css文件在loaders处理后会变成js代码同时那个html文件引入的该js文件，就会创建一个style标签，标签内容就是css文件的内容
                    'css-loader'        //将css文件内容转换成js代码
                ],
            },
            {
                test: /\.s[ac]ss$/,
                use: [
                    MiniCssExtractPlugin.loader,
                    'css-loader',
                    {
                        loader:'postcss-loader',
                        options:{
                            postcssOptions:{
                                plugins:[
                                    'postcss-preset-env'
                                ]
                            }
                        }
                    },
                    'sass-loader'       //将sass文件转换成css文件
                ]
            },
            {
                test: /\.(png|jpg|gif|svg)$/,
                type: 'asset',
                parser: {
                    dataUrlCondition: {
                        maxSize: 10 * 1024      //小于10kb的图片会被base64处理
                    }
                },
                generator: {
                    // [hash:10] 哈希值取前十位
                    filename: 'img/[hash:10][ext][query]'      //图片打包后的文件名
                }
            },
            {
                test: /\.(ttf|woff2|woff)$/,
                type: 'asset/resource',
                generator: {
                    // [hash:10] 哈希值取前十位
                    filename: 'fonts/[hash:10][ext][query]'      //图片打包后的文件名
                }
            },
            {
                test: /\.js$/,                                   //babel配置
                exclude: /node_modules/,                         //排除node_modules下的文件
                use: {
                    loader: 'babel-loader', 
                    // options: {   配置写到外界配置文件里面
                    //     presets: ['@babel/preset-env'],
                    // },
                },
            },
        ]
    },
    plugins:[
        new ESLintPlugin({          //eslint
            context : path.resolve(__dirname, '../src'),
        }),
        ...pages.map(page => new HtmlWebpackPlugin({
            // 输出的HTML文件名
            filename: `pages/${page.name}.html`,
            // 入口chunk，与entry中的key对应,用于指定对应的入口文件
            chunks: [page.name],
            // HTML模板路径
            template: path.resolve(__dirname, `../public/${page.name}.html`),
            // HTML标题
            title: page.title
        })),
        new MiniCssExtractPlugin({         //css抽离
            filename: 'css/[name].css',
        }),
        new CssMinimizerPlugin(),
    ],
    mode: 'production',
    devtool: 'source-map'
}
