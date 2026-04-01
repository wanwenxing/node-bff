const axios = require('axios');
const config = require('../config');

class AggregationController {
  /**
   * 接口聚合示例：并发获取用户信息和用户的文章列表
   */
  async getUserWithPosts(ctx) {
    const userId = ctx.params.id;
    if (!userId) {
      ctx.throw(400, 'User ID is required');
    }

    try {
      // 使用 Promise.all 并发请求两个不同的底层服务接口
      const [userResponse, postsResponse] = await Promise.all([
        axios.get(`${config.services.user}/users/${userId}`),
        axios.get(`${config.services.post}/users/${userId}/posts`)
      ]);

      // 组装并裁剪返回给前端的数据
      const userInfo = userResponse.data;
      const userPosts = postsResponse.data;

      // 在BFF层处理逻辑，返回对前端更友好的数据结构
      ctx.body = {
        code: 200,
        message: 'success',
        data: {
          user: {
            id: userInfo.id,
            name: userInfo.name,
            email: userInfo.email,
            company: userInfo.company?.name
          },
          posts: userPosts.map(post => ({
            id: post.id,
            title: post.title,
            // 截取摘要
            summary: post.body ? post.body.substring(0, 50) + '...' : ''
          }))
        }
      };
    } catch (error) {
      console.error('Aggregation Error:', error.message);
      // 如果后端服务报错，这里统一包装错误格式
      ctx.throw(
        error.response ? error.response.status : 500,
        'Failed to fetch aggregated data'
      );
    }
  }
}

module.exports = new AggregationController();
