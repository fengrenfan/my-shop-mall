<template>
  <view class="container">
    <!-- 购物车为空 -->
    <view class="empty-cart" v-if="cartItems.length === 0">
      <image class="empty-image" src="/static/empty-cart.png" mode="aspectFit"></image>
      <text class="empty-text">购物车还是空的</text>
      <text class="empty-desc">快去挑选心仪的商品吧</text>
      <button class="go-shopping" @click="goToHome">去逛逛</button>
    </view>

    <!-- 购物车列表 -->
    <view class="cart-list" v-else>
      <!-- 批量操作栏 -->
      <view class="batch-toolbar" v-if="cartItems.length > 0">
        <view class="batch-actions">
          <view class="batch-btn delete" @click="showBatchDelete">
            <text class="batch-icon">🗑️</text>
            <text class="batch-text">删除</text>
          </view>
          <view class="batch-btn favorite" @click="batchAddFavorite">
            <text class="batch-icon">❤️</text>
            <text class="batch-text">收藏</text>
          </view>
          <view class="batch-btn share" @click="batchShare">
            <text class="batch-icon">📤</text>
            <text class="batch-text">分享</text>
          </view>
        </view>
      </view>

      <!-- 商品列表 -->
      <view class="cart-items">
        <view class="cart-item" v-for="(item, index) in cartItems" :key="index">
          <!-- 商品选择 -->
          <view class="checkbox" :class="{ checked: item.selected }" @click="toggleSelect(index)">
            <text class="check-icon" v-if="item.selected">✓</text>
          </view>

          <!-- 商品图片 -->
          <view class="product-image-container">
            <image class="product-image" :src="item.image" mode="aspectFill" @click="goToProduct(item)"></image>
            <view class="stock-status" v-if="item.stock < 5">
              <text class="stock-text">仅剩{{item.stock}}件</text>
            </view>
          </view>
          
          <view class="product-info">
            <!-- 商品名称 -->
            <view class="product-header">
              <text class="product-name text-ellipsis">{{item.name}}</text>
              <text class="stock-badge" v-if="item.stock === 0">缺货</text>
            </view>
            
            <!-- 商品描述和优惠 -->
            <view class="product-details">
              <text class="product-desc text-ellipsis">{{item.desc}}</text>
              <view class="product-tags">
                <text class="tag" v-if="item.discount">{{item.discount}}折</text>
                <text class="tag limit-tag" v-if="item.limitQuantity">限量</text>
                <text class="tag new-tag" v-if="item.isNew">新品</text>
              </view>
            </view>
            
            <!-- 价格区域 -->
            <view class="price-section">
              <view class="price-info">
                <text class="current-price">¥{{item.price}}</text>
                <text class="original-price">¥{{item.originalPrice}}</text>
                <text class="discount-info" v-if="item.originalPrice > item.price">省{{item.originalPrice - item.price}}</text>
              </view>
              
              <!-- 运费信息 -->
              <view class="shipping-info" v-if="item.shippingFee > 0">
                <text class="shipping-text">含运费 ¥{{item.shippingFee}}</text>
              </view>
              
              <!-- 优惠券 -->
              <view class="coupon-section" v-if="item.coupons && item.coupons.length > 0">
                <view class="coupon-item">
                  <text class="coupon-text">{{item.coupons[0].name}}</text>
                  <text class="coupon-value">-¥{{item.coupons[0].value}}</text>
                </view>
                <text class="more-coupons">+{{item.coupons.length - 1}}更多</text>
              </view>
            </view>
            
            <!-- 底部操作区 -->
            <view class="product-bottom">
              <!-- 数量控制 -->
              <view class="quantity-control">
                <view class="quantity-btn minus" :class="{ disabled: item.quantity <= 1 || item.stock === 0 }" @click="decreaseQuantity(index)">-</view>
                <input class="quantity-input" type="number" :value="item.quantity" :disabled="item.stock === 0" @input="changeQuantity(index, $event)" />
                <view class="quantity-btn plus" :class="{ disabled: item.quantity >= item.stock && item.stock > 0 }" @click="increaseQuantity(index)">+</view>
              </view>
              
              <!-- 商品推荐 -->
              <view class="recommend-section" v-if="index === 0">
                <text class="recommend-text">✨ 买二享优惠</text>
                <text class="recommend-price">¥{{item.price * 0.9}}</text>
              </view>
            </view>
          </view>

          <!-- 更多操作按钮 -->
          <view class="more-actions">
            <view class="action-btn" @click="showSpecOptions(index)">
              <text class="action-text">规格</text>
              <text class="action-arrow">></text>
            </view>
            <view class="action-btn delete-btn" @click="showDeleteConfirm(index)">
              <text class="action-text">删除</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 批量删除确认框 -->
      <view class="batch-delete-modal" v-if="showBatchDeleteDialog">
        <view class="modal-content">
          <text class="modal-title">确认批量删除</text>
          <text class="modal-desc">将删除选中的{{selectedCount}}件商品，删除后无法恢复</text>
          <view class="modal-actions">
            <button class="cancel-btn" @click="cancelBatchDelete">取消</button>
            <button class="confirm-btn" @click="confirmBatchDelete">确认删除</button>
          </view>
        </view>
      </view>

      <!-- 底部结算栏 -->
      <view class="checkout-bar">
        <view class="select-all" @click="toggleSelectAll">
          <view class="checkbox" :class="{ checked: allSelected }">
            <text class="check-icon" v-if="allSelected">✓</text>
          </view>
          <text class="select-text">全选</text>
        </view>
        <view class="total-info">
          <text class="total-text">合计：</text>
          <text class="total-price">¥{{totalPrice}}</text>
        </view>
        <button class="checkout-btn" @click="goToCheckout">结算({{selectedCount}})</button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      cartItems: [
        {
          id: 1,
          name: 'iPhone 15 Pro',
          desc: '钛金属设计，超强性能，专业级摄影系统',
          price: 7999,
          originalPrice: 8999,
          image: '/static/product/iphone.jpg',
          quantity: 1,
          selected: false,
          stock: 10,
          discount: '限时8.8折',
          limitQuantity: false,
          isNew: true,
          shippingFee: 0,
          coupons: [
            { name: '新人优惠', value: 100 },
            { name: '满减优惠', value: 50 }
          ],
          addTime: new Date().getTime()
        },
        {
          id: 2,
          name: '华为Mate 60',
          desc: '麒麟芯片，摄影大师，5G智能旗舰',
          price: 6999,
          originalPrice: 7999,
          image: '/static/product/huawei.jpg',
          quantity: 2,
          selected: true,
          stock: 3,
          discount: '满减优惠',
          limitQuantity: true,
          isNew: false,
          shippingFee: 0,
          coupons: [
            { name: '会员专享', value: 200 }
          ],
          addTime: new Date().getTime() - 86400000 // 1天前添加
        },
        {
          id: 3,
          name: '小米14',
          desc: '徕卡影像，旗舰体验，性能强劲',
          price: 4299,
          originalPrice: 4699,
          image: '/static/product/xiaomi.jpg',
          quantity: 1,
          selected: false,
          stock: 0,
          discount: false,
          limitQuantity: false,
          isNew: false,
          shippingFee: 10,
          coupons: [],
          addTime: new Date().getTime() - 172800000 // 2天前添加
        }
      ],
      showBatchDeleteDialog: false,
      selectedItemsForBatch: [],
      totalShippingFee: 0
    }
  },
  computed: {
    allSelected() {
      return this.cartItems.length > 0 && this.cartItems.every(item => item.selected)
    },
    selectedCount() {
      return this.cartItems.filter(item => item.selected).reduce((sum, item) => sum + item.quantity, 0)
    },
    totalPrice() {
      const selectedItems = this.cartItems.filter(item => item.selected && item.stock > 0)
      const sum = selectedItems.reduce((total, item) => total + (item.price * item.quantity), 0)
      // 应用优惠券
      const discount = selectedItems.reduce((total, item) => {
        if (item.coupons && item.coupons.length > 0) {
          return total + item.coupons[0].value * item.quantity
        }
        return total
      }, 0)
      return (sum - discount).toFixed(2)
    },
    totalOriginalPrice() {
      return this.cartItems
        .filter(item => item.selected && item.stock > 0)
        .reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0)
        .toFixed(2)
    },
    totalDiscount() {
      const selectedItems = this.cartItems.filter(item => item.selected && item.stock > 0)
      const originalSum = selectedItems.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0)
      const currentSum = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      const couponDiscount = selectedItems.reduce((total, item) => {
        if (item.coupons && item.coupons.length > 0) {
          return total + item.coupons[0].value * item.quantity
        }
        return total
      }, 0)
      return ((originalSum - currentSum) + couponDiscount).toFixed(2)
    },
    totalShippingFee() {
      const selectedItems = this.cartItems.filter(item => item.selected && item.stock > 0)
      return selectedItems.reduce((sum, item) => sum + item.shippingFee, 0)
    },
    hasItemsWithStock() {
      return this.cartItems.some(item => item.stock > 0)
    }
  },
    // 数量控制改进
    increaseQuantity(index) {
      const item = this.cartItems[index]
      if (item.stock > 0 && item.quantity < item.stock) {
        item.quantity++
        this.saveToLocalStorage()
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
      }
    },
    
    decreaseQuantity(index) {
      if (this.cartItems[index].quantity > 1) {
        this.cartItems[index].quantity--
        this.saveToLocalStorage()
      }
    },
  methods: {
    loadCartFromStorage() {
      try {
        const cartData = uni.getStorageSync('cartItems')
        if (cartData) {
          this.cartItems = JSON.parse(cartData)
        }
      } catch (e) {
        console.error('加载购物车数据失败:', e)
      }
    },
    saveCartToStorage() {
      try {
        uni.setStorageSync('cartItems', JSON.stringify(this.cartItems))
      } catch (e) {
        console.error('保存购物车数据失败:', e)
      }
    },
    toggleSelect(index) {
      this.cartItems[index].selected = !this.cartItems[index].selected
      this.saveCartToStorage()
    },
    toggleSelectAll() {
      const allSelected = !this.allSelected
      this.cartItems.forEach(item => {
        item.selected = allSelected
      })
      this.saveCartToStorage()
    },
    increaseQuantity(index) {
      this.cartItems[index].quantity++
      this.saveCartToStorage()
    },
    decreaseQuantity(index) {
      if (this.cartItems[index].quantity > 1) {
        this.cartItems[index].quantity--
        this.saveCartToStorage()
      }
    },
    changeQuantity(index, event) {
      const value = parseInt(event.detail.value) || 1
      if (value >= 1) {
        this.cartItems[index].quantity = value
        this.saveCartToStorage()
      }
    },
    showDeleteConfirm(index) {
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这个商品吗？',
        success: (res) => {
          if (res.confirm) {
            this.deleteItem(index)
          }
        }
      })
    },
    deleteItem(index) {
      this.cartItems.splice(index, 1)
      this.saveCartToStorage()
      uni.showToast({
        title: '删除成功',
        icon: 'success'
      })
    },
    goToHome() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    },
    goToProduct(item) {
      uni.navigateTo({
        url: `/pages/product/detail?id=${item.id}`
      })
    },
    goToCheckout() {
      const selectedItems = this.cartItems.filter(item => item.selected && item.stock > 0)
      if (selectedItems.length === 0) {
        uni.showToast({
          title: '请选择要结算的商品',
          icon: 'none'
        })
        return
      }
      
      // 检查是否有库存不足的商品
      const outOfStockItems = this.cartItems.filter(item => item.selected && item.stock === 0)
      if (outOfStockItems.length > 0) {
        uni.showModal({
          title: '商品缺货',
          content: `部分商品已缺货，请移除后结算。`,
          confirmText: '移除缺货商品',
          success: (res) => {
            if (res.confirm) {
              // 移除缺货商品
              this.cartItems = this.cartItems.filter(item => item.stock > 0)
              this.saveCartToStorage()
              // 重新尝试结算
              this.goToCheckout()
            }
          }
        })
        return
      }
      
      // 保存选中的商品到本地
      uni.setStorageSync('selectedItems', JSON.stringify(selectedItems))
      uni.setStorageSync('totalPrice', this.totalPrice)
      uni.setStorageSync('totalShippingFee', this.totalShippingFee)
      
      uni.navigateTo({
        url: '/pages/order/checkout'
      })
    },
    
    // 批量删除相关方法
    showBatchDelete() {
      const selectedItems = this.cartItems.filter(item => item.selected)
      if (selectedItems.length === 0) {
        uni.showToast({
          title: '请先选择要删除的商品',
          icon: 'none'
        })
        return
      }
      this.showBatchDeleteDialog = true
    },
    cancelBatchDelete() {
      this.showBatchDeleteDialog = false
    },
    confirmBatchDelete() {
      this.cartItems = this.cartItems.filter(item => !item.selected)
      this.saveCartToStorage()
      this.showBatchDeleteDialog = false
      uni.showToast({
        title: '批量删除成功',
        icon: 'success'
      })
    },
    
    // 收藏相关方法
    batchAddFavorite() {
      const selectedItems = this.cartItems.filter(item => item.selected)
      if (selectedItems.length === 0) {
        uni.showToast({
          title: '请先选择要收藏的商品',
          icon: 'none'
        })
        return
      }
      
      // 模拟收藏到收藏夹
      let favorites = []
      try {
        const favoritesData = uni.getStorageSync('favorites')
        if (favoritesData) {
          favorites = JSON.parse(favoritesData)
        }
      } catch (e) {
        console.error('读取收藏夹失败:', e)
      }
      
      // 添加选中商品到收藏夹（避免重复）
      selectedItems.forEach(item => {
        const exists = favorites.some(fav => fav.id === item.id)
        if (!exists) {
          favorites.push({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            addTime: new Date().getTime()
          })
        }
      })
      
      uni.setStorageSync('favorites', JSON.stringify(favorites))
      uni.showToast({
        title: `已添加${selectedItems.length}件商品到收藏夹`,
        icon: 'success'
      })
    },
    
    // 分享相关方法
    batchShare() {
      const selectedItems = this.cartItems.filter(item => item.selected)
      if (selectedItems.length === 0) {
        uni.showToast({
          title: '请先选择要分享的商品',
          icon: 'none'
        })
        return
      }
      
      // 构建分享内容
      const shareText = `我在XXX商城发现了不错的商品：\n${selectedItems.map(item => `${item.name} ¥${item.price}`).join('\n')}`
      
      uni.shareWithSystem({
        summary: shareText,
        success: () => {
          uni.showToast({
            title: '分享成功',
            icon: 'success'
          })
        },
        fail: () => {
          uni.showToast({
            title: '分享失败',
            icon: 'none'
          })
        }
      })
    },
    
    // 规格选择
    showSpecOptions(index) {
      uni.showActionSheet({
        itemList: ['颜色', '内存', '版本'],
        success: (res) => {
          uni.showToast({
            title: `已切换到${res.tapIndex === 0 ? '颜色' : res.tapIndex === 1 ? '内存' : '版本'}选择`,
            icon: 'none'
          })
        }
      })
    },
    
    // 检查商品库存
    checkStock() {
      const lowStockItems = this.cartItems.filter(item => item.stock < 5 && item.stock > 0)
      const outOfStockItems = this.cartItems.filter(item => item.stock === 0)
      
      if (outOfStockItems.length > 0) {
        uni.showToast({
          title: `有${outOfStockItems.length}件商品已缺货`,
          icon: 'none'
        })
      }
      
      if (lowStockItems.length > 0) {
        uni.showToast({
          title: `有${lowStockItems.length}件商品库存不足`,
          icon: 'none'
        })
      }
    },
    
    // 检查价格变动
    checkPriceChanges() {
      try {
        const savedCartData = uni.getStorageSync('savedCartItems')
        if (savedCartData) {
          const savedCart = JSON.parse(savedCartData)
          const priceChanges = []
          
          savedCart.forEach(savedItem => {
            const currentItem = this.cartItems.find(item => item.id === savedItem.id)
            if (currentItem && savedItem.price !== currentItem.price) {
              priceChanges.push({
                name: currentItem.name,
                oldPrice: savedItem.price,
                newPrice: currentItem.price
              })
            }
          })
          
          if (priceChanges.length > 0) {
            uni.showModal({
              title: '价格提醒',
              content: `部分商品价格已变动：${priceChanges.map(item => `${item.name}: ¥${item.oldPrice}→¥${item.newPrice}`).join('\n')}`,
              confirmText: '我知道了',
              showCancel: false
            })
          }
        }
      } catch (e) {
        console.error('检查价格变动失败:', e)
      }
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/uni.scss';

.container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 120rpx 40rpx;
  
  .empty-image {
    width: 200rpx;
    height: 200rpx;
    margin-bottom: 40rpx;
  }
  
  .empty-text {
    font-size: 32rpx;
    color: #333;
    margin-bottom: 16rpx;
  }
  
  .empty-desc {
    font-size: 28rpx;
    color: #999;
    margin-bottom: 60rpx;
  }
  
  .go-shopping {
    background-color: #FF6B6B;
    color: #fff;
    padding: 24rpx 60rpx;
    border-radius: 50rpx;
    font-size: 28rpx;
    border: none;
  }
}

.cart-list {
  min-height: 100vh;
}

.cart-items {
  background-color: #fff;
  
  .cart-item {
    display: flex;
    align-items: flex-start;
    padding: 30rpx;
    border-bottom: 1rpx solid #f5f5f5;
    
    .checkbox {
      width: 40rpx;
      height: 40rpx;
      border: 2rpx solid #ddd;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-right: 20rpx;
      margin-top: 10rpx;
      flex-shrink: 0;
      
      &.checked {
        background-color: #FF6B6B;
        border-color: #FF6B6B;
        
        .check-icon {
          color: #fff;
          font-size: 24rpx;
        }
      }
    }
    
    .product-image {
      width: 160rpx;
      height: 160rpx;
      border-radius: 8rpx;
      margin-right: 20rpx;
      flex-shrink: 0;
    }
    
    .product-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .product-name {
        font-size: 28rpx;
        font-weight: 500;
        color: $uni-text-color;
        margin-bottom: 10rpx;
      }
      
      .product-desc {
        font-size: 24rpx;
        color: $uni-text-color-grey;
        margin-bottom: 20rpx;
      }
      
      .product-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .price {
          .current-price {
            font-size: 32rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
          
          .original-price {
            font-size: 24rpx;
            color: $uni-text-color-grey;
            text-decoration: line-through;
            margin-left: 10rpx;
          }
        }
        
        .quantity-control {
          display: flex;
          align-items: center;
          border: 1rpx solid #e5e5e5;
          border-radius: 8rpx;
          overflow: hidden;
          
          .quantity-btn {
            width: 60rpx;
            height: 50rpx;
            display: flex;
            justify-content: center;
            align-items: center;
            background-color: #fff;
            color: #666;
            font-size: 28rpx;
            
            &.minus {
              border-right: 1rpx solid #e5e5e5;
              
              &.disabled {
                color: #ccc;
                cursor: not-allowed;
              }
            }
            
            &.plus {
              border-left: 1rpx solid #e5e5e5;
            }
          }
          
          .quantity-input {
            width: 80rpx;
            height: 50rpx;
            text-align: center;
            font-size: 28rpx;
            border: none;
            background-color: #fff;
          }
        }
      }
    }
    
    .delete-btn {
      margin-left: 20rpx;
      width: 60rpx;
      height: 60rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      
      .delete-icon {
        font-size: 32rpx;
        color: #ff4757;
      }
    }
  }
}

.checkout-bar {
  position: fixed;
  bottom: 100rpx; /* 避免被tabbar遮挡，向上移动100rpx（tabbar的高度） */
  left: 0;
  right: 0;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 30rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  
  .select-all {
    display: flex;
    align-items: center;
    
    .checkbox {
      width: 40rpx;
      height: 40rpx;
      border: 2rpx solid #ddd;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-right: 10rpx;
      
      &.checked {
        background-color: #FF6B6B;
        border-color: #FF6B6B;
        
        .check-icon {
          color: #fff;
          font-size: 24rpx;
        }
      }
    }
    
    .select-text {
      font-size: 28rpx;
      color: #333;
    }
  }
  
  .total-info {
    display: flex;
    align-items: baseline;
    
    .total-text {
      font-size: 28rpx;
      color: #333;
    }
    
    .total-price {
      font-size: 36rpx;
      font-weight: bold;
      color: #FF6B6B;
    }
  }
  
  .checkout-btn {
    background-color: #FF6B6B;
    color: #fff;
    padding: 16rpx 40rpx;
    border-radius: 50rpx;
    font-size: 28rpx;
    border: none;
    min-width: 200rpx;
  }
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>