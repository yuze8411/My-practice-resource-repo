export default {
  darkMode: 'class', // 必须设置为 'class'，否则无法通过 html 类名切换
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}", // 确保扫描到你的组件
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
