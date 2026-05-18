<template>
  <view class="container">
    <!-- 配送信息 -->
    <view class="delivery-info">
      <view class="delivery-header">
        <text class="delivery-status">{{order.statusText}}</text>
        <text class="delivery-time" v-if="order.status === 'shipped'">{{order.shipTime}}</text>
      </view>
      <view class="delivery-content">
        <view class="logistics-item" v-for="(logistics, index) in order.logistics" :key="index">
          <view class="logistics-time">{{logistics.time}}</view>
          <view class="logistics-info">{{logistics.content}}</view>
        </view>
      </view>
    </view>

    <!-- 订单信息 -->
    <view class="order-info">
      <view class="section-title">订单信息</view>
      <view class="order-detail">
        <view class="detail-item">
          <text class="detail-label">订单号：</text>
          <text class="detail-value">{{order.orderNumber}}</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">下单时间：</text>
          <text class="detail-value">{{order.createTime}}</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">支付方式：</text>
          <text class="detail-value">微信支付</text>
        </view>
        <view class="detail-item">
          <text class="detail-label">配送地址：</text>
          <text class="detail-value">{{order.address}}</text>
        </view>
      </view>
    </view>

    <!-- 商品信息 -->
    <view class="products-info">
      <view class="section-title">商品信息</view>
      <view class="product-list">
        <view class="product-item" v-for="(product, index) in order.products" :key="index">
          <image class="product-image" :src="product.image" mode="aspectFill"></image>
          <view class="product-detail">
            <text class="product-name">{{product.name}}</text>
            <text class="product-desc">{{product.desc}}</text>
            <view class="product-bottom">
              <text class="product-price">¥{{product.price}}</text>
              <text class="product-quantity">x{{product.quantity}}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 价格明细 -->
    <view class="price-details">
      <view class="section-title">价格明细</view>
      <view class="price-list">
        <view class="price-item">
          <text class="price-label">商品总额</text>
          <text class="price-value">¥{{order.totalAmount}}</text>
        </view>
        <view class="price-item">
          <text class="price-label">运费</text>
          <text class="price-value">¥{{order.shippingFee}}</text>
        </view>
        <view class="price-item" v-if="order.discountAmount > 0">
          <text class="price-label">优惠</text>
          <text class="price-value text-red">-¥{{order.discountAmount}}</text>
        </view>
        <view class="price-item total">
          <text class="price-label">实付金额</text>
          <text class="price-value">¥{{order.payAmount}}</text>
        </view>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="total-info">
        <text class="total-text">实付：</text>
        <text class="total-price">¥{{order.payAmount}}</text>
      </view>
      <view class="action-buttons">
        <button class="action-btn" v-for="(action, index) in order.actions" :key="index" 
          @click="handleAction(action)">
          {{action.text}}
        </button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      orderId: '',
      order: {
        id: 1,
        orderNumber: '2024041300001',
        status: 'shipped',
        statusText: '待收货',
        createTime: '2024-04-13 10:30:00',
        shipTime: '2024-04-13 14:20:00',
        address: '北京市朝阳区某某街道某某小区1号楼1单元101室',
        totalAmount: 7999,
        shippingFee: 0,
        discountAmount: 0,
        payAmount: 7999,
        logistics: [
          {
            time: '2024-04-13 14:20:00',
            content: '快递员已揽收，快单号：SF1234567890'
          },
          {
            time: '2024-04-13 10:30:00',
            content: '商家已发货，等待快递揽收'
          },
          {
            time: '2024-04-13 09:15:00',
            content: '商家正在处理您的订单'
          },
          {
            time: '2024-04-13 09:00:00',
            content: '订单已提交，等待商家处理'
          }
        ],
        products: [
          {
            id: 1,
            name: 'iPhone 15 Pro',
            desc: '钛金属设计，超强性能，专业级摄影系统',
            price: 7999,
            quantity: 1,
            image: '/static/product/iphone.jpg'
          }
        ],
        actions: ['查看物流', '申请退款', '联系客服']
      }
    }
  },
  onLoad(options) {
    this.orderId = options.id || '1'
    this.loadOrderDetail()
  },
  methods: {
    loadOrderDetail() {
      // 模拟加载订单详情
      setTimeout(() => {
        uni.showToast({
          title: '订单详情加载成功',
          icon: 'success'
        })
      }, 500)
    },
    handleAction(action) {
      switch (action.text) {
        case '查看物流':
          this.viewLogistics()
          break
        case '申请退款':
          this.applyRefund()
          break
        case '联系客服':
          this.contactService()
          break
        case '确认收货':
          this.confirmReceipt()
          break
        case '评价':
          this.reviewOrder()
          break
        case '再次购买':
          this.rebuyOrder()
          break
        default:
          uni.showToast({
            title: action.text,
            icon: 'none'
          })
      }
    },
    viewLogistics() {
      uni.showToast({
        title: '查看物流信息',
        icon: 'none'
      })
    },
    applyRefund() {
      uni.navigateTo({
        url: '/pages/order/refund'
      })
    },
    contactService() {
      uni.makePhoneCall({
        phoneNumber: '400-123-4567'
      })
    },
    confirmReceipt() {
      uni.showModal({
        title: '确认收货',
        content: '确定要确认收货吗？',
        success: (res) => {
          if (res.confirm) {
            this.order.status = 'completed'
            this.order.statusText = '已完成'
            uni.showToast({
              title: '确认收货成功',
              icon: 'success'
            })
          }
        }
      })
    },
    reviewOrder() {
      uni.navigateTo({
        url: '/pages/order/review'
      })
    },
    rebuyOrder() {
      uni.showToast({
        title: '重新购买该商品',
        icon: 'success'
      })
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/uni.scss';

.container {
  background-color: #f5f5f5;
  padding-bottom: 120rpx;
}

.delivery-info {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 12rpx;
  overflow: hidden;
  
  .delivery-header {
    background-color: #fff5f5;
    padding: 30rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1rpx solid #f5f5f5;
    
    .delivery-status {
      font-size: 32rpx;
      font-weight: 500;
      color: #FF6B6B;
    }
    
    .delivery-time {
      font-size: 24rpx;
      color: #666;
    }
  }
  
  .delivery-content {
    padding: 30rpx;
    
    .logistics-item {
      display: flex;
      margin-bottom: 30rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .logistics-time {
        width: 160rpx;
        font-size: 24rpx;
        color: #666;
        flex-shrink: 0;
      }
      
      .logistics-info {
        font-size: 28rpx;
        color: $uni-text-color;
        line-height: 1.4;
        flex: 1;
      }
    }
  }
}

.order-info,
.products-info,
.price-details {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 12rpx;
  padding: 30rpx;
  
  .section-title {
    font-size: 32rpx;
    font-weight: 500;
    color: $uni-text-color;
    margin-bottom: 30rpx;
    display: block;
  }
  
  .order-detail {
    .detail-item {
      display: flex;
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .detail-label {
        font-size: 28rpx;
        color: $uni-text-color-grey;
        width: 160rpx;
        flex-shrink: 0;
      }
      
      .detail-value {
        font-size: 28rpx;
        color: $uni-text-color;
        flex: 1;
      }
    }
  }
  
  .product-list {
    .product-item {
      display: flex;
      margin-bottom: 30rpx;
      padding-bottom: 30rpx;
      border-bottom: 1rpx solid #f5f5f5;
      
      &:last-child {
        margin-bottom: 0;
        padding-bottom: 0;
        border-bottom: none;
      }
      
      .product-image {
        width: 160rpx;
        height: 160rpx;
        border-radius: 8rpx;
        margin-right: 20rpx;
        flex-shrink: 0;
      }
      
      .product-detail {
        flex: 1;
        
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
    }
  }
  
  .price-list {
    .price-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 20rpx;
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .price-label {
        font-size: 28rpx;
        color: $uni-text-color;
      }
      
      .price-value {
        font-size: 28rpx;
        color: $uni-text-color;
        
        &.text-red {
          color: #FF6B6B;
        }
      }
      
      &.total {
        .price-label {
          font-size: 32rpx;
          font-weight: 500;
        }
        
        .price-value {
          font-size: 36rpx;
          font-weight: 500;
          color: #FF6B6B;
        }
      }
    }
  }
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100rpx;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
  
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
  
  .action-buttons {
    display: flex;
    gap: 20rpx;
    
    .action-btn {
      padding: 16rpx 30rpx;
      border-radius: 8rpx;
      font-size: 28rpx;
      border: none;
      background-color: #fff;
      color: #333;
      border: 1rpx solid #e5e5e5;
      
      &.primary {
        background-color: #FF6B6B;
        color: #fff;
        border-color: #FF6B6B;
      }
    }
  }
}
</style>