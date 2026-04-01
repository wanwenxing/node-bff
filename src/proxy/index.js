const proxy = require('koa-proxies');
const config = require('../config');

function setupProxy(app) {
  // 将 /api/user/* 的请求代理到 user 服务
  app.use(proxy('/api/users', {
    target: config.services.user,
    changeOrigin: true,
    rewrite: path => path.replace(/^\/api\/users/, '/users'),
    logs: true
  }));

  // 将 /api/post/* 的请求代理到 post 服务
  app.use(proxy('/api/posts', {
    target: config.services.post,
    changeOrigin: true,
    rewrite: path => path.replace(/^\/api\/posts/, '/posts'),
    logs: true
  }));
}

module.exports = setupProxy;
