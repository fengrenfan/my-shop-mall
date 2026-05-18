# 电商商城

基于 uni-app 的多端电商小程序项目，支持微信小程序、H5、App等多端运行。

## 项目简介

这是一个完整的电商小程序框架，包含首页、分类、购物车、个人中心、商品详情、订单管理等核心功能模块。

## 功能特性

- 🛒 **商品展示**：商品列表、详情页、分类浏览
- 🛍️ **购物车**：商品添加、数量调整、选择结算
- 👤 **用户中心**：个人信息、订单管理、会员体系
- 📦 **订单管理**：订单跟踪、物流查询、售后服务
- 🏪 **分类导航**：商品分类、快速筛选
- 💬 **客服支持**：在线客服、售后咨询
- 📱 **多端支持**：微信小程序、H5、App
- 🎨 **响应式设计**：适配不同屏幕尺寸

## 项目结构

```
my-Pro/
├── pages/                    # 页面文件
│   ├── index/               # 首页
│   │   └── index.vue       # 首页组件
│   ├── category/             # 分类页面
│   │   └── index.vue       # 分类组件
│   ├── cart/                # 购物车页面
│   │   └── index.vue       # 购物车组件
│   ├── user/                # 个人中心
│   │   └── index.vue       # 个人中心组件
│   ├── product/             # 商品相关
│   │   └── detail.vue      # 商品详情页
│   └── order/               # 订单相关
│       ├── index.vue       # 订单列表
│       └── detail.vue      # 订单详情
├── components/              # 组件文件
│   └── my-button.vue       # 自定义按钮组件
├── utils/                   # 工具函数
│   ├── request.js          # HTTP请求工具
│   └── format.js           # 格式化工具
├── static/                  # 静态资源
│   ├── tabbar/             # 底部导航图标
│   ├── banner/             # 轮播图资源
│   └── product/            # 商品图片
├── App.vue                 # 应用入口
├── main.js                 # 主入口文件
├── manifest.json           # 应用配置
├── pages.json              # 页面配置
├── uni.scss               # 全局样式变量
└── package.json            # 依赖配置
```

## 技术栈

- **uni-app**：跨平台开发框架
- **Vue.js 2.x**：前端框架
- **SCSS**：预处理器
- **Vuex**：状态管理（可选）
- **DCloud UI**：UI组件库（可选）

## 快速开始

### 1. 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd my-Pro

# 安装依赖
npm install
```

### 2. 配置项目

编辑 `manifest.json` 文件，配置你的应用信息：

```json
{
  "name": "电商商城",
  "appid": "你的小程序appid",
  "description": "基于uni-app的多端电商平台"
}
```

### 3. 开发运行

```bash
# 开发模式
npm run dev

# 构建项目
npm run build

# 预览
npm run serve
```

## 主要页面

### 首页（index）
- 商品轮播展示
- 分类导航
- 推荐商品
- 搜索功能

### 分类页（category）
- 左右分类导航
- 商品列表
- 筛选功能

### 购物车（cart）
- 商品选择
- 数量调整
- 价格计算
- 批量操作

### 个人中心（user）
- 用户信息
- 订单管理
- 收藏夹
- 地址管理

### 商品详情（product/detail）
- 商品图片轮播
- 价格信息
- 规格选择
- 加入购物车
- 立即购买

### 订单相关
- 订单列表
- 订单详情
- 物流跟踪
- 售后服务

## API接口

### 商品接口
- `/api/products` - 商品列表
- `/api/products/:id` - 商品详情
- `/api/categories` - 商品分类

### 购物车接口
- `/api/cart` - 购物车列表
- `/api/cart/add` - 添加商品
- `/api/cart/update` - 更新数量
- `/api/cart/remove` - 删除商品

### 订单接口
- `/api/orders` - 订单列表
- `/api/orders/:id` - 订单详情
- `/api/orders/create` - 创建订单

## 本地存储

项目使用 `uni.setStorageSync` 和 `uni.getStorageSync` 进行本地数据存储：

- `cartItems` - 购物车数据
- `userInfo` - 用户信息
- `token` - 登录令牌
- `selectedItems` - 选中的结算商品

## 样式定制

### 主题颜色

在 `uni.scss` 中修改全局变量：

```scss
$uni-primary: #FF6B6B; // 主色调
$uni-success: #4CD964; // 成功色
$uni-warning: #FF9500; // 警告色
$uni-error: #FF3B30;   // 错误色
```

### 响应式设计

项目使用 rpx 单位，自动适配不同屏幕尺寸。

## 开发指南

### 添加新页面

1. 在 `pages` 目录下创建新的页面文件夹
2. 在 `pages.json` 中注册页面路由
3. 开发页面组件

### 自定义组件

1. 在 `components` 目录下创建组件文件
2. 在页面中引入使用

### 接口对接

1. 修改 `utils/request.js` 配置接口地址
2. 在相应页面中调用接口

## 注意事项

1. **多端兼容**：注意不同平台API差异，使用条件编译
2. **性能优化**：合理使用懒加载、图片压缩等技术
3. **用户体验**：添加加载状态、错误处理等
4. **数据缓存**：合理使用本地存储提高性能
5. **安全考虑**：敏感数据加密传输，防止XSS攻击

## 部署说明

### 小程序平台

1. 在微信公众平台注册账号
2. 获取AppID
3. 配置域名白名单
4. 上传代码包审核发布

### H5平台

1. 配置Web服务器
2. 设置跨域代理
3. 优化SEO和性能

### App平台

1. 配置打包参数
2. 申请应用签名
3. 发布到应用商店

## 技术支持

如有问题，请提交Issues或联系开发团队。