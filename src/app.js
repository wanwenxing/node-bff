const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const router = require('./routes');
const proxyMiddleware = require('./proxy');
const config = require('./config');
const authMiddleware = require('./middlewares/authMiddleware');

const app = new Koa();

// 全局错误处理
app.use(async (ctx, next) => {
  try {
    await next();
  } catch (err) {
    ctx.status = err.status || 500;
    ctx.body = {
      code: err.status || 500,
      message: err.message || 'Internal Server Error'
    };
    ctx.app.emit('error', err, ctx);
  }
});

// 解析请求体
app.use(bodyParser());

// 全局 Token 鉴权中间件
app.use(authMiddleware);

// 注册代理中间件 (需要放在路由之前，如果路由未匹配则走代理)
proxyMiddleware(app);

// 注册路由
app.use(router.routes());
app.use(router.allowedMethods());

app.on('error', (err, ctx) => {
  console.error('Server Error:', err);
});

app.listen(config.port, () => {
  console.log(`BFF Server is running at http://localhost:${config.port}`);
});
