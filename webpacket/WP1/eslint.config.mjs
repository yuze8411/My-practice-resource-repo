import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: globals.browser } },
  { files: ["**/*.js"], languageOptions: { sourceType: "script" } },
  {
    rules:{   //在此配置eslint规则
      "no-ternary" : 'error'
    },
    languageOptions: {
      ecmaVersion: "latest", // 支持最新 ES 特性
      sourceType: "module",  // 使用 ES modules（若用 CommonJS 则设为 "script"）
      
      // 全局变量（如浏览器环境的 window、Node.js 的 global）
      globals: {
        browser: true,
        node: true
      }
    },
  }
]);
