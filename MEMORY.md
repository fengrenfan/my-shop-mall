# MEMORY.md - 长期记忆

## 服务器（唯一）

### 服务器（新）
- IP: 124.222.204.236
- SSH密钥: /Users/fengrenfan/Desktop/project/xiaodigua.pem
- 用户: ubuntu（非root）
- 项目路径: /home/app/mall/
- 容器: cosmetics-admin (5174), cosmetics-server (3001), cosmetics-mock-server (3000)
- Nginx配置: /etc/nginx/sites-enabled/xiaodigua.shop（挂载到容器的nginx）

## 项目

### cosmetics-shop
- 仓库: https://github.com/fengrenfan/cosmetics-shop
- 本地路径: /Users/fengrenfan/feng_pro/cosmetics-shop
- Token: <已移除，请手动添加>
- 提交信息统一使用中文

## 重要操作习惯

- 修改 server/ 后端代码后，必须：
  1. `kill $(lsof -ti :3001)` 杀掉旧进程
  2. `cd /cosmetics-shop/server && npm run dev` 重启
- 不要只依赖 `nest start --watch`，有些修改不会自动热重载

## 用户信息
- 主人: 冯仁凡
- 语言: 中文优先