<template>
  <view class="container">
    <!-- 订单状态切换 -->
    <view class="order-tabs">
      <view class="tab-item" 
        v-for="(tab, index) in orderTabs" 
        :key="index"
        :class="{ active: currentTab === tab.type }"
        @click="switchTab(tab.type)"
      >
        <text class="tab-text">{{tab.name}}</text>
        <text class="tab-count" v-if="tab.count > 0">{{tab.count}}</text>
      </view>
    </view>

    <!-- 订单列表 -->
    <view class="order-list">
      <view class="empty-order" v-if="filteredOrders.length === 0">
        <image class="empty-image" src="/static/empty-order.png" mode="aspectFit"></image>
        <text class="empty-text">暂无订单</text>
        <button class="go-shopping" @click="goToHome">去逛逛</button>
      </view>

      <view class="order-item" v-for="(order, index) in filteredOrders" :key="index" @click="goToOrderDetail(order)">
        <view class="order-header">
          <text class="order-number">订单号：{{order.orderNumber}}</text>
          <text class="order-status">{{order.statusText}}</text>
        </view>

        <view class="order-content">
          <image class="product-image" :src="order.products[0].image" mode="aspectFill"></image>
          <view class="product-info">
            <text class="product-name text-ellipsis">{{order.products[0].name}}</text>
            <text class="product-desc text-ellipsis">{{order.products[0].desc}}</text>
            <view class="product-bottom">
              <text class="product-price">¥{{order.products[0].price}}</text>
              <text class="product-quantity">x{{order.products[0].quantity}}</text>
            </view>
          </view>
          <view class="order-more" v-if="order.products.length > 1">
            <text class="more-text">共{{order.products.length}}件</text>
          </view>
        </view>

        <view class="order-footer">
          <view class="order-total">
            <text class="total-text">共{{order.totalQuantity}}件</text>
            <text class="total-price">合计：¥{{order.totalAmount}}</text>
          </view>
          <view class="order-actions">
            <button class="action-btn" v-for="(action, actionIndex) in order.actions" :key="actionIndex" 
              @click.stop="handleOrderAction(order, action)">
              {{action.text}}
            </button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currentTab: 'all',
      orderTabs: [
        { name: '全部', type: 'all', count: 0 },
        { name: '待付款', type: 'unpaid', count: 2 },
        { name: '待发货', type: 'unshipped', count: 1 },
        { name: '待收货', type: 'shipped', count: 0 },
        { name: '待评价', type: 'review', count: 3 }
      ],
      orders: [
        {
          id: 1,
          orderNumber: '2024041300001',
          status: 'unpaid',
          statusText: '待付款',
          totalAmount: 7999,
          totalQuantity: 1,
          createTime: '2024-04-13 10:30:00',
          products: [
            {
              id: 1,
              name: 'iPhone 15 Pro',
              desc: '钛金属设计，超强性能',
              price: 7999,
              quantity: 1,
              image: '/static/product/iphone.jpg'
            }
          ],
          actions: ['取消订单', '立即付款']
        },
        {
          id: 2,
          orderNumber: '2024041300002',
          status: 'unshipped',
          statusText: '待发货',
          totalAmount: 13998,
          totalQuantity: 2,
          createTime: '2024-04-13 09:15:00',
          products: [
            {
              id: 2,
              name: '华为Mate 60',
              desc: '麒麟芯片，摄影大师',
              price: 6999,
              quantity: 1,
              image: '/static/product/huawei.jpg'
            },
            {
              id: 3,
              name: '小米14',
              desc: '徕卡影像，旗舰体验',
              price: 6999,
              quantity: 1,
              image: '/static/product/xiaomi.jpg'
            }
          ],
          actions: ['查看物流', '申请退款']
        },
        {
          id: 3,
          orderNumber: '2024041200003',
          status: 'shipped',
          statusText: '待收货',
          totalAmount: 4299,
          totalQuantity: 1,
          createTime: '2024-04-12 15:20:00',
          products: [
            {
              id: 4,
              name: 'OPPO Find X6',
              desc: '哈苏影像，超级夜景',
              price: 4299,
              quantity: 1,
              image: '/static/product/oppo.jpg'
            }
          ],
          actions: ['确认收货', '查看物流']
        },
        {
          id: 4,
          orderNumber: '2024041100004',
          status: 'completed',
          statusText: '已完成',
          totalAmount: 5999,
          totalQuantity: 1,
          createTime: '2024-04-11 14:10:00',
          products: [
            {
              id: 5,
              name: 'MacBook Pro',
              desc: 'M3芯片，强劲性能',
              price: 5999,
              quantity: 1,
              image: '/static/product/macbook.jpg'
            }
          ],
          actions: ['再次购买', '评价']
        },
        {
          id: 5,
          orderNumber: '2024041000005',
          status: 'review',
          statusText: '待评价',
          totalAmount: 2999,
          totalQuantity: 1,
          createTime: '2024-04-10 11:45:00',
          products: [
            {
              id: 6,
              name: 'Apple Watch',
              desc: '健康监测，运动追踪',
              price: 2999,
              quantity: 1,
              image: '/static/product/watch.jpg'
            }
          ],
          actions: ['查看订单', '评价']
        }
      ]
    }
  },
  computed: {
    filteredOrders() {
      if (this.currentTab === 'all') {
        return this.orders
      }
      return this.orders.filter(order => order.status === this.currentTab)
    }
  },
  onLoad(options) {
    // 根据传入的type参数切换标签页
    if (options.type) {
      this.switchTab(options.type)
    }
    this.updateTabCounts()
  },
  methods: {
    switchTab(type) {
      this.currentTab = type
    },
    updateTabCounts() {
      // 更新各个标签页的订单数量
      this.orderTabs.forEach(tab => {
        if (tab.type === 'all') {
          tab.count = this.orders.length
        } else {
          tab.count = this.orders.filter(order => order.status === tab.type).length
        }
      })
    },
    goToOrderDetail(order) {
      uni.navigateTo({
        url: `/pages/order/detail?id=${order.id}`
      })
    },
    handleOrderAction(order, action) {
      switch (action.text) {
        case '立即付款':
          this.payOrder(order)
          break
        case '取消订单':
          this.cancelOrder(order)
          break
        case '确认收货':
          this.confirmReceipt(order)
          break
        case '评价':
          this.reviewOrder(order)
          break
        case '再次购买':
          this.rebuyOrder(order)
          break
        case '查看物流':
          this.viewLogistics(order)
          break
        case '申请退款':
          this.refundOrder(order)
          break
        case '查看订单':
          this.goToOrderDetail(order)
          break
        default:
          uni.showToast({
            title: action.text,
            icon: 'none'
          })
      }
    },
    payOrder(order) {
      uni.showModal({
        title: '提示',
        content: '确定要支付订单吗？支付金额：¥' + order.totalAmount,
        success: (res) => {
          if (res.confirm) {
            // 模拟支付
            setTimeout(() => {
              order.status = 'shipped'
              order.statusText = '待收货'
              uni.showToast({
                title: '支付成功',
                icon: 'success'
              })
              this.updateTabCounts()
            }, 1500)
          }
        }
      })
    },
    cancelOrder(order) {
      uni.showModal({
        title: '提示',
        content: '确定要取消这个订单吗？',
        success: (res) => {
          if (res.confirm) {
            order.status = 'cancelled'
            order.statusText = '已取消'
            uni.showToast({
              title: '订单已取消',
              icon: 'success'
            })
            this.updateTabCounts()
          }
        }
      })
    },
    confirmReceipt(order) {
      uni.showModal({
        title: '提示',
        content: '确定要确认收货吗？',
        success: (res) => {
          if (res.confirm) {
            order.status = 'completed'
            order.statusText = '已完成'
            uni.showToast({
              title: '确认收货成功',
              icon: 'success'
            })
            this.updateTabCounts()
          }
        }
      })
    },
    reviewOrder(order) {
      uni.navigateTo({
        url: `/pages/order/review?id=${order.id}`
      })
    },
    rebuyOrder(order) {
      uni.showToast({
        title: '重新购买该商品',
        icon: 'success'
      })
    },
    viewLogistics(order) {
      uni.navigateTo({
        url: `/pages/order/logistics?id=${order.id}`
      })
    },
    refundOrder(order) {
      uni.navigateTo({
        url: `/pages/order/refund?id=${order.id}`
      })
    },
    goToHome() {
      uni.switchTab({
        url: '/pages/index/index'
      })
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/uni.scss';

.container {
  background-color: #f5f5f5;
}

.order-tabs {
  display: flex;
  background-color: #fff;
  padding: 0 30rpx;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  
  .tab-item {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 24rpx 0;
    position: relative;
    
    &.active {
      .tab-text {
        color: #FF6B6B;
        font-weight: 500;
      }
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 40rpx;
        height: 4rpx;
        background-color: #FF6B6B;
        border-radius: 2rpx;
      }
    }
    
    .tab-text {
      font-size: 28rpx;
      color: #666;
    }
    
    .tab-count {
      position: absolute;
      top: 10rpx;
      right: 20rpx;
      background-color: #ff4757;
      color: #fff;
      font-size: 20rpx;
      padding: 2rpx 8rpx;
      border-radius: 20rpx;
      min-width: 30rpx;
      text-align: center;
    }
  }
}

.order-list {
  padding: 20rpx;
  
  .empty-order {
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
      color: #666;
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
  
  .order-item {
    background-color: #fff;
    border-radius: 12rpx;
    margin-bottom: 20rpx;
    overflow: hidden;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .order-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30rpx;
      border-bottom: 1rpx solid #f5f5f5;
      
      .order-number {
        font-size: 28rpx;
        color: $uni-text-color;
      }
      
      .order-status {
        font-size: 28rpx;
        color: #FF6B6B;
        font-weight: 500;
      }
    }
    
    .order-content {
      display: flex;
      padding: 30rpx;
      border-bottom: 1rpx solid #f5f5f5;
      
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
          align-items: baseline;
          
          .product-price {
            font-size: 32rpx;
            font-weight: bold;
            color: #FF6B6B;
          }
          
          .product-quantity {
            font-size: 24rpx;
            color: $uni-text-color-grey;
          }
        }
      }
      
      .order-more {
        display: flex;
        justify-content: center;
        align-items: center;
        background-color: #fff5f5;
        padding: 8rpx 16rpx;
        border-radius: 20rpx;
        margin-left: 20rpx;
        
        .more-text {
          font-size: 24rpx;
          color: #FF6B6B;
        }
      }
    }
    
    .order-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 30rpx;
      
      .order-total {
        .total-text {
          font-size: 24rpx;
          color: $uni-text-color-grey;
        }
        
        .total-price {
          font-size: 28rpx;
          color: #FF6B6B;
          font-weight: 500;
        }
      }
      
      .order-actions {
        display: flex;
        gap: 20rpx;
        
        .action-btn {
          padding: 12rpx 24rpx;
          border-radius: 8rpx;
          font-size: 26rpx;
          border: none;
          background-color: #f5f5f5;
          color: #666;
          
          &.primary {
            background-color: #FF6B6B;
            color: #fff;
          }
        }
      }
    }
  }
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>