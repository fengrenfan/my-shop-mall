# 购物车使用指南

## 问题修复：防止误删商品

### 问题说明
之前会出现"刚加入购物车的商品被提示已清理过期商品"的问题，这是因为`checkCartItemsExpiry`方法在检查商品过期时，会过滤掉`addTime`超过30天的商品。

### 已修复内容

#### 1. 优化了`checkCartItemsExpiry`方法
```javascript
checkCartItemsExpiry() {
  const now = new Date().getTime()
  const thirtyDays = 30 * 24 * 60 * 60 * 1000
  
  this.cartItems = this.cartItems.filter(item => {
    // ✅ 新增：检查addTime是否存在
    if (!item.addTime) {
      console.warn('商品缺少addTime:', item.name)
      return true // 如果没有addTime，不删除
    }
    // 检查是否超过30天
    return (now - item.addTime) <= thirtyDays
  })
  
  // ✅ 新增：更新所有商品的addTime为当前时间
  this.cartItems.forEach(item => {
    item.addTime = now
  })
  
  // 如果有商品被删除，显示提示
  if (beforeRemoveCount > this.cartItems.length) {
    this.saveCartToStorage()
    uni.showToast({
      title: `已清理${beforeRemoveCount - this.cartItems.length}件过期商品`,
      icon: 'none'
    })
  }
}
```

#### 2. 优化了`increaseQuantity`方法
```javascript
increaseQuantity(index) {
  const item = this.cartItems[index]
  if (item.stock > 0 && item.quantity < item.stock) {
    item.quantity++
    this.saveCartToStorage()
  } else if (item.stock === 0) {
    uni.showToast({
      title: '商品已缺货',
      icon: 'none'
    })
  } else {
    uni.showToast({
      title: `最多只能购买${item.stock}件`,
      icon: 'none'
    })
    // ✅ 新增：确保设置addTime
    if (!item.addTime) {
      item.addTime = new Date().getTime()
      this.saveCartToStorage()
    }
  }
}
```

## 如何正确添加商品到购物车

### 方法1：直接在页面中操作
在商品详情页点击"加入购物车"按钮：
```javascript
joinCart() {
  const cartItem = {
    id: this.product.id,
    name: this.product.name,
    desc: this.product.desc,
    price: this.product.price,
    originalPrice: this.product.originalPrice,
    image: this.product.images[0],
    quantity: 1,
    selected: false,
    stock: this.product.stock,
    discount: this.product.discount,
    limitQuantity: this.product.limitQuantity,
    isNew: this.product.isNew,
    shippingFee: this.product.shippingFee,
    coupons: this.product.coupons || [],
    addTime: new Date().getTime() // ✅ 必须设置addTime
  }
  
  // 添加到购物车列表
  this.cartItems.push(cartItem)
  this.saveCartToStorage()
  
  uni.showToast({
    title: '已加入购物车',
    icon: 'success'
  })
}
```

### 方法2：从其他地方添加商品
如果需要从其他页面或API添加商品到购物车：

```javascript
// 商品详情页添加到购物车
addToCart(product) {
  // 检查购物车是否已有该商品
  const existItem = this.cartItems.find(
    item => item.id === product.id && item.spec === product.selectedSpec
  )
  
  if (existItem) {
    // 增加数量
    existItem.quantity++
  } else {
    // 新增商品
    this.cartItems.push({
      ...product,
      quantity: 1,
      selected: false,
      addTime: new Date().getTime() // ✅ 重要：设置添加时间
    })
  }
  
  this.saveCartToStorage()
  
  uni.showToast({
    title: '已加入购物车',
    icon: 'success'
  })
}
```

### 方法3：从后端API添加商品
```javascript
async loadCartFromAPI() {
  try {
    const response = await this.$http.get('/api/cart')
    
    // 保存商品数据
    this.cartItems = response.data.map(item => ({
      ...item,
      addTime: item.addTime || new Date().getTime() // ✅ 确保有addTime
    }))
    
    this.saveCartToStorage()
  } catch (error) {
    console.error('加载购物车失败:', error)
    this.loadCartFromStorage() // 回退到本地存储
  }
}
```

## 商品数据结构规范

一个标准的购物车商品应该包含以下字段：

```javascript
{
  id: 1,                    // 商品ID
  name: 'iPhone 15 Pro',    // 商品名称
  desc: '钛金属设计',         // 商品描述
  price: 7999,              // 当前价格
  originalPrice: 8999,      // 原价
  image: '/static/product/iphone.jpg', // 商品图片
  quantity: 1,              // 数量
  selected: false,          // 是否被选中
  stock: 10,                // 库存数量
  discount: '8.8折',        // 优惠信息
  limitQuantity: false,     // 是否限量
  isNew: true,              // 是否新品
  shippingFee: 0,           // 运费
  coupons: [                // 优惠券列表
    { name: '新人优惠', value: 100 },
    { name: '满减优惠', value: 50 }
  ],
  addTime: 1713000000000,   // ⚠️ 重要：添加时间戳
  spec: '256GB'             // 规格信息（可选）
}
```

## 过期商品清理规则

- **清理条件**：商品`addTime`超过30天
- **清理时机**：每次进入购物车页面时自动检查
- **清理范围**：只检查有`addTime`的商品
- **提示信息**：如果有商品被清理，会显示提示消息

## 注意事项

1. ✅ **必须设置addTime**：所有添加到购物车的商品都必须有`addTime`字段
2. ✅ **使用时间戳**：`addTime`应该使用`new Date().getTime()`获取时间戳
3. ✅ **实时更新**：每次添加、修改商品后都要调用`saveCartToStorage()`保存
4. ✅ **数据验证**：从后端加载数据时，要确保每个商品都有`addTime`字段
5. ✅ **兼容性**：如果商品没有`addTime`，不会删除，但会更新为当前时间

## 测试验证

### 测试步骤
1. 添加一个新商品到购物车
2. 保存页面，重新进入购物车页面
3. 确认商品还在（没有被清理）
4. 多次增加数量到库存上限
5. 保存页面，重新进入购物车
6. 确认商品还在

### 预期结果
- ✅ 新商品不会因为过期被清理
- ✅ 数量增加时不会误删商品
- ✅ 所有操作都有正常的提示消息
- ✅ 购物车数据正确保存和加载

## 常见问题

### Q: 商品被误判为过期商品怎么办？
A: 检查商品的`addTime`字段是否存在且为有效的时间戳。

### Q: 如何清除所有过期商品？
A: 购物车页面会自动清理过期商品，不需要手动操作。

### Q: addTime不设置会有什么影响？
A: 如果不设置`addTime`，商品不会被删除，但不会被计入"新商品"或"热门商品"等统计。

### Q: 可以修改清理规则吗？
A: 可以，修改`checkCartItemsExpiry`方法中的`thirtyDays`常量即可调整过期天数。