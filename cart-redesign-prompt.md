# 重构购物车页面样式

## 任务
重构 `/Users/fengrenfan/feng_pro/cosmetics-shop/miniapp/src/pages/cart/index.vue` 的样式，参考 `/Users/fengrenfan/feng_pro/stitch_/_3/code.html` 的设计风格。

## 参考设计关键元素（来自 code.html）

### 配色系统
```css
--primary: #bb0004
--primary-container: #e1251b
--secondary-container: #feb700
--surface: #fbf9f9
--surface-lowest: #ffffff
--surface-low: #f5f3f3
--surface-high: #e9e8e7
--surface-bright: #fbf9f9
--surface-container-lowest: #ffffff
--surface-container-low: #f5f3f3
--surface-container: #efeded
--surface-container-high: #e9e8e7
--surface-container-highest: #e3e2e2
--on-surface: #1b1c1c
--on-surface-variant: #5d3f3b
--outline-variant: #e7bdb7
```

### 字体
- 标题/Price: `font-family: 'Manrope', sans-serif; font-weight: 800`
- 正文: `font-family: 'Inter', sans-serif`

### 设计风格
1. **固定头部**: `fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] h-16`，左侧 location_on 图标 + "搜索商品" 文字，右侧 qr_code_scanner + "管理"
2. **商品卡片**: `bg-surface-container-lowest rounded-xl p-4 flex gap-4`，hover 时 `hover:bg-surface-bright`，transition `transition-all`
3. **圆形选择框**: `w-5 h-5 rounded-full border-outline-variant`，选中时 `bg-primary border-primary`
4. **商品图片**: `w-24 h-24 rounded-lg overflow-hidden`，背景 `bg-surface-container-low`
5. **SKU标签**: `text-[10px] bg-surface-container-high px-2 py-0.5 rounded text-on-surface-variant font-medium`
6. **数量步进器**: 圆形胶囊样式 `bg-surface-container-low rounded-full px-1 py-1`，+/- 按钮圆形 `w-7 h-7 rounded-full`，加减号使用 `remove`/`add` 图标
7. **价格**: `¥` 小号 + 整数大号加粗 + `.00` 小号，全部红色 primary
8. **底部结算栏**: `fixed bottom-0 backdrop-blur-xl bg-white/90`，左侧全选 + 合计价格，右侧结算按钮（渐变背景 `kinetic-gradient: linear-gradient(135deg, #bb0004 0%, #e1251b 100%)`，`rounded-full px-6 py-3 font-bold`
9. **猜你喜欢**: 横向分割线 + 中间标题，中间爱心图标
10. **图标**: 使用 `Material Symbols Outlined`，示例: `location_on`, `qr_code_scanner`, `remove`, `add`, `favorite`, `shopping_cart`

### 底部安全区
`padding-bottom: calc(20rpx + env(safe-area-inset-bottom))`

## 要求
- 保持所有 JS 逻辑不变，只改模板和样式
- 使用 SCSS，变量复用已有变量
- 商品图片尺寸保持 160rpx × 160rpx，圆角 16rpx
- 价格显示格式不变（¥整数 + .00 小数）
- 删除支付图标区域，结算按钮简洁风格
- 整体风格向参考设计靠拢：圆角更大、卡片更悬浮感、底部栏更毛玻璃
