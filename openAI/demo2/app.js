const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const axios = require('axios');

app.engine('html', require('express-art-template'));
app.use('/public/', express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'html');

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.render('opai.html');
});

// 处理AI请求的路由
app.get('/api/getData', async (req, res) => {
    const { question: message } = req.query;
    
    if (!message) {
        return res.status(400).json({ error: '请输入问题' });
    }
    
    // 设置SSE响应头
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders(); // 发送头信息
    
    try {
        // 使用 DashScope 智能体 API
        const apiKey = process.env.DASHSCOPE_API_KEY || "你的API密钥";
        const appId = "a21b5609ac8f48c38475c66a063ea321"; // 您的智能体ID
        const url = `https://dashscope.aliyuncs.com/api/v1/apps/${appId}/completion_stream`;

        const data = {
            input: {
                prompt: message
            },
            parameters: {
                // 可以根据需要添加参数
            },
            stream: {
                incremental_output: true
            }
        };

        // 创建一个可读流来处理SSE响应
        const response = await axios.post(url, data, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            responseType: 'stream'
        });

        // 处理流式响应
        let buffer = '';
        response.data.on('data', (chunk) => {
            if (res.writableEnded) return;
            
            buffer += chunk.toString();
            const lines = buffer.split('\n');
            buffer = lines.pop(); // 保留不完整的行

            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    try {
                        const eventData = line.substring(6); // 移除 'data: ' 前缀
                        if (eventData.trim() === '[DONE]') {
                            res.write(`data: ${JSON.stringify({ finishReason: 'stop' })}\n\n`);
                            res.end();
                            return;
                        }
                        
                        const parsed = JSON.parse(eventData);
                        const text = parsed.output?.choices?.[0]?.text || '';
                        const finishReason = parsed.output?.choices?.[0]?.finish_reason;
                        
                        if (text) {
                            res.write(`data: ${JSON.stringify({ content: text })}\n\n`);
                        }
                        
                        if (finishReason) {
                            res.write(`data: ${JSON.stringify({ finishReason })}\n\n`);
                            res.end();
                            return;
                        }
                    } catch (e) {
                        console.error('解析SSE数据失败:', e);
                    }
                }
            }
        });

        response.data.on('error', (error) => {
            console.error('流式响应错误:', error);
            res.write(`data: ${JSON.stringify({ error: error.message || '流式响应错误' })}\n\n`);
            res.end();
        });

    } catch (error) {
        console.error('API调用错误:', error);
        res.write(`data: ${JSON.stringify({ error: error.message || 'API调用失败' })}\n\n`);
        res.end();
    }
});

// 启动服务器
const PORT = process.env.PORT || 5000;
app.listen(PORT, function () {
    console.log(`服务器启动成功，请访问：http://127.0.0.1:${PORT}`);
});



/**
 * 
 * 
 * 
 * 下面是每一个chunk片段的结构
 * {
  id: "chatcmpl-123456...", // 本次流式请求的唯一标识
  object: "chat.completion.chunk", // 固定值，标识这是一个流式片段
  created: 1718234567, // 片段生成的时间戳（Unix 时间）
  model: "qwen-plus", // 使用的模型名称
  choices: [
    {
      delta: {
        // 本次片段新增的内容（可能包含角色或文本）
        // 首次片段可能有 role（如 "assistant"），后续片段主要是 content
        role?: "assistant", 
        content?: "你好，这是" // 本次片段的文本内容（可能为空）
      },
      finish_reason: null | "stop" | "length" | "function_call" | ... 
      // 标识生成状态：null 表示未结束，"stop" 表示正常结束，其他值为终止原因
      index: 0 // 选择项索引（多轮选择时用，通常为 0）
    }
  ],
  usage?: { 
    // 仅最后一个片段会包含（因设置了 stream_options: { include_usage: true }）
    prompt_tokens: 10, // 输入提示的 tokens 数量
    completion_tokens: 20, // 生成回复的 tokens 数量
    total_tokens: 30 // 总 tokens 数量
  }
}
  主要使用的是：choices[0].delta.content
               choices[0].finish_reason
 */