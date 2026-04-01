const Router = require('@koa/router');
const aggregationController = require('../controllers/aggregationController');

const router = new Router();

// 健康检查接口
router.get('/health', async (ctx) => {
  ctx.body = {
    status: 'ok',
    message: 'BFF service is running smoothly'
  };
});

// 接口聚合示例：获取用户及该用户的文章信息
router.get('/api/agg/user-posts/:id', aggregationController.getUserWithPosts);

module.exports = router;
