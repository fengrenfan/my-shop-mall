# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

Add whatever helps you do your job. This is your cheat sheet.

### 服务器
- IP: 124.222.204.236
- SSH密钥: /Users/fengrenfan/Desktop/project/xiaodigua.pem
- 用户: ubuntu
- 项目路径: /home/app/mall/
- Nginx: /etc/nginx/sites-enabled/xiaodigua.shop
- Docker容器: cosmetics-admin(5174)、cosmetics-server(3001)、cosmetics-mock-server(3000)
- 部署方式: docker cp 打包文件到容器内nginx目录

### GitHub
- cosmetics-shop 仓库: https://github.com/fengrenfan/cosmetics-shop
- 项目路径: /Users/fengrenfan/feng_pro/cosmetics-shop
- Token: <已移除>
- **提交信息统一使用中文**

### 重启后端服务（重要！）
修改 `/cosmetics-shop/server/` 下的后端代码后，必须：
1. `kill $(lsof -ti :3001)` 杀掉旧进程
2. `cd /cosmetics-shop/server && npm run dev` 重启
不要只依赖 `nest start --watch`，有些修改不会自动热重载。

### 启动脚本
`bash ~/.openclaw/workspace/start-cosmetics.sh` — 同时启动 mock-server(3000)、server(3001)、admin(5174)
