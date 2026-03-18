# MiniMax API 集成指南

本知识库应用已集成 MiniMax API，用于实现 AI 智能问答功能。

## 环境变量配置

在项目根目录创建 `.env.local` 文件，添加以下环境变量：

```
VITE_MINIMAX_API_KEY=key
VITE_MINIMAX_GROUP_ID=sk-api-5u8JFn6C15sn-v2KvWXbmagHAU05pIu0TLW5EpFEFyardq8zpgvGkopuKNt7vKoBIPJrjtkP_omt6Dy_QfDX4v5MBbz1DHm-WxPUeMFP2zftCtBz-xdrLAs
```

## 获取 API 密钥

1. 访问 [MiniMax 官网](https://www.minimaxi.com/)
2. 注册账户并登录
3. 在控制台获取您的 API Key 和 Group ID
4. 将这些信息添加到 `.env.local` 文件中

## API 调用流程

当用户提问时，应用会：

1. 收集用户的问题和当前文档内容
2. 发送请求到 `/api/minimax/chat` 端点
3. 后端调用 MiniMax API 进行处理
4. 返回 AI 生成的回答
5. 将对话记录保存到记忆系统中

## 功能特性

- **文档感知**：AI 会根据当前文档内容进行回答
- **对话记忆**：保持对话上下文，支持多轮对话
- **记忆管理**：所有对话记录独立保存，不影响原文档
- **实时预览**：在记忆面板中查看所有历史对话

## 故障排除

如果 API 调用失败：

1. 检查环境变量是否正确配置
2. 确认 API Key 和 Group ID 有效
3. 检查网络连接
4. 查看浏览器控制台的错误信息

## 注意事项

- 请妥善保管您的 API Key，不要提交到版本控制系统
- 确保 `.env.local` 文件在 `.gitignore` 中
- 每个 API 调用都会产生费用，请关注使用情况
