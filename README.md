# Node.js BFF Project

这是一个基于 Koa 构建的 BFF (Backend For Frontend) 层服务项目，实现了路由、接口代理和接口聚合功能。

## 项目结构

```text
src/
├── app.js                 # 服务入口文件
├── config/
│   └── index.js           # 配置文件 (端口、后端服务地址)
├── controllers/
│   └── aggregationController.js # 接口聚合逻辑控制器
├── proxy/
│   └── index.js           # 接口反向代理配置
└── routes/
    └── index.js           # 路由配置
```

## 核心依赖

- **[koa](https://koajs.com/)**: 核心 Web 框架
- **[@koa/router](https://github.com/koajs/router)**: 路由处理中间件
- **[koa-bodyparser](https://github.com/koajs/bodyparser)**: 请求体解析中间件
- **[koa-proxies](https://github.com/vagusX/koa-proxies)**: 代理中间件
- **[axios](https://axios-http.com/)**: HTTP 客户端，用于发送聚合请求

## 快速开始

1. **安装依赖**
   ```bash
   npm install
   ```

2. **启动服务**
   ```bash
   npm start
   # 或者使用开发模式（热重载）
   npm run dev
   ```
   服务默认运行在 `http://localhost:3000`

## 功能演示

项目中使用了 `JSONPlaceholder` 作为模拟的底层服务，演示了以下功能：

### 1. 基础路由 (Health Check)
提供服务状态检查接口：
- **请求**: `GET http://localhost:3000/health`

### 2. 接口代理 (Proxy)
将前端发往 `/api/users/*` 和 `/api/posts/*` 的请求直接转发到目标服务，并支持路径重写。
- **请求**: `GET http://localhost:3000/api/users/1`
- **处理**: 请求将被代理到 `https://jsonplaceholder.typicode.com/users/1`

### 3. 接口聚合 (Aggregation)
在 BFF 层并发请求多个后端接口，将数据组合、裁剪后统一返回给前端，减少前端请求次数和数据传输量。
- **请求**: `GET http://localhost:3000/api/agg/user-posts/1`
- **处理**:
  - 请求后端接口 1 获取 User 详情
  - 请求后端接口 2 获取 User 发布的 Posts 列表
  - 将两者数据合并，并提取关键字段（如截取文章摘要）返回
