const config = {
  port: process.env.PORT || 3000,
  // 代理的目标服务地址
  services: {
    user: 'https://jsonplaceholder.typicode.com', // 使用 JSONPlaceholder 作为示例目标服务
    post: 'https://jsonplaceholder.typicode.com',
  }
};

module.exports = config;
