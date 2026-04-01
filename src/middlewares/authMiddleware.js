const jwt = require('jsonwebtoken');

/**
 * 全局 Token 鉴权中间件
 */
const authMiddleware = async (ctx, next) => {
  // 定义白名单，不需要鉴权的路由
  const whiteList = ['/health', '/api/login'];
  
  if (whiteList.includes(ctx.path)) {
    return await next();
  }

  // 1. 从请求头中获取 token，通常在 Authorization 字段
  // 格式通常为 "Bearer <token>"，这里简单处理，提取 token 字符串
  const authHeader = ctx.headers.authorization;
  const token = authHeader ? authHeader.replace('Bearer ', '') : null;

  // 2. 如果没有 token
  if (!token) {
    ctx.status = 401;
    ctx.body = { code: 401, message: '未提供 Token，请先登录' };
    return;
  }

  // 3. 解析 Token 并验证是否过期
  try {
    // 使用 jwt.decode 仅仅解析出 payload，不验证签名（如果需要验证签名，应使用 jwt.verify 并传入 secret）
    // 注意：如果是前端传过来的规范 JWT 格式，通常解出来是个对象
    const decoded = jwt.decode(token);

    if (!decoded || typeof decoded !== 'object') {
      ctx.status = 401;
      ctx.body = { code: 401, message: '无效的 Token 格式' };
      return;
    }

    // 获取 token 中的过期时间 exp (通常为秒级时间戳)
    const exp = decoded.exp;

    if (!exp) {
      // 如果 token 中没有 exp 字段，根据业务决定是放行还是拒绝，这里暂定为无效
      ctx.status = 401;
      ctx.body = { code: 401, message: 'Token 缺少过期时间标识' };
      return;
    }

    // 获取当前时间的秒级时间戳
    const currentTime = Math.floor(Date.now() / 1000);

    // 判断：如果当前时间大于（或等于）过期时间，则表示已过期
    if (currentTime >= exp) {
      ctx.status = 401;
      ctx.body = { code: 401, message: 'Token 已过期，请重新登录' };
      return;
    }

    // 可以在 ctx.state 挂载解析后的用户信息，供后续业务使用
    ctx.state.user = decoded;

  } catch (err) {
    ctx.status = 401;
    ctx.body = { code: 401, message: 'Token 解析失败' };
    return;
  }

  // 4. Token 验证通过，继续执行后续的中间件 (代理、路由等)
  await next();
};

module.exports = authMiddleware;
