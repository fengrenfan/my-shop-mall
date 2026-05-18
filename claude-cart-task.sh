#!/bin/bash
source ~/.nvm/nvm.sh && nvm use 18 > /dev/null 2>&1
export PATH="/Users/fengrenfan/.nvm/versions/node/v18.20.8/bin:$PATH"

/Users/fengrenfan/.nvm/versions/node/v18.20.8/bin/claude \
  --print \
  --system "你是 uni-app/Vue3 开发专家。请基于参考设计重构购物车页面。" \
  --prompt "请阅读以下文件：
1. 参考设计：/Users/fengrenfan/feng_pro/stitch_/_3/code.html
2. 现有购物车页面：/Users/fengrenfan/feng_pro/cosmetics-shop/miniapp/src/pages/cart/index.vue

任务：重构购物车页面的模板(HTML)和样式(SCSS)，参考 code.html 的设计风格，但适配 uni-app 语法。

关键适配说明：
- uni-app 中 class 使用 rpx 单位（如 32rpx = 32*屏幕宽度/750）
- 背景色用 SCSS 变量（如 \$surface-container-lowest）
- 图标用 iconfont class（如 iconfont location_on），不是 Material Symbols class
- 使用 rpx 而非 px

设计要求：
1. 顶部固定头部，玻璃模糊效果，左侧 location_on+搜索商品，右侧 qr_code_scanner+管理
2. 商品卡片 bg-surface-container-lowest rounded-xl，hover 变亮
3. 圆形选择框 w-5 h-5 rounded-full，选中时 bg-primary border-primary
4. 商品图片 160rpx × 160rpx，rounded-lg
5. 数量步进器：bg-surface-container-low rounded-full 胶囊内，+/- 按钮圆形
6. 价格：¥ 小 + 整数大 Manrope 加粗 + .00 小，全部 primary 红色
7. 底部结算栏：fixed bottom-0 backdrop-blur-xl bg-white/90，左侧全选+合计，右侧渐变结算按钮 rounded-full
8. 猜你喜欢：分割线+中间标题+爱心图标

保持 JS 逻辑不变，只改 template 和 style 部分。

输出完整的 Vue 单文件组件（包含 template、script、style），直接写入 /Users/fengrenfan/feng_pro/cosmetics-shop/miniapp/src/pages/cart/index.vue"
