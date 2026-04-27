// app.js
const express = require('express');
const app = express();
const path = require('path');

// 创建 SSE 路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'demo.html')); // 指向具体的文件路径
});

app.get('/api/sse', (req, res) => {
  // 1. 设置 SSE 响应头(必备)
  res.writeHead(200, {
    'Content-Type': 'text/event-stream; charset=utf-8',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Access-Control-Allow-Origin': '*'
  });

  // 2. 处理断点续传：获取客户端的 Last-Event-ID
  let lastEventId = parseInt(req.headers['last-event-id']) || 0;
  let currentId = lastEventId;

  // 3. 定时向客户端推送数据
  const interval = setInterval(() => {
    currentId++;
    // 构造 SSE 格式数据
    const sseData = [
      `event: notification`,
      `id: ${currentId}`,
      `data: ${JSON.stringify({
        time: (new Date()).toLocaleTimeString(),
        content: `实时数据 ${currentId}`
      })}`,
      `retry: 3000`,
      ``
    ].join('\n') + '\n\n';;

    // 发送数据到客户端
    res.write(sseData);

    // 模拟连接关闭
    if (currentId >= 5) {
      clearInterval(interval);
      res.write(': 连接即将关闭\n\n');
      res.end();
    }
  }, 2000);

  // 监听客户端断开连接事件
  req.on('close', () => {
    clearInterval(interval);
    console.log('客户端已断开 SSE 连接');
  });
});

// 启动服务器
app.listen(3000, () => {
  console.log('SSE 服务器已启动，端口 3000');
  console.log('客户端可访问：http://localhost:3000/api/sse');
});