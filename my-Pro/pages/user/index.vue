<template>
  <view class="container">
    <!-- 用户信息区域 -->
    <view class="user-header">
      <view class="user-info" @click="goToLogin" v-if="!isLoggedIn">
        <view class="avatar">
          <text class="avatar-icon">👤</text>
        </view>
        <view class="user-detail">
          <text class="user-name">登录/注册</text>
          <text class="user-desc">登录后享受更多服务</text>
        </view>
        <text class="arrow">></text>
      </view>
      
      <view class="user-info" v-else>
        <view class="avatar">
          <text class="avatar-icon">👨</text>
        </view>
        <view class="user-detail">
          <text class="user-name">{{userInfo.name}}</text>
          <text class="user-desc">{{userInfo.phone}}</text>
        </view>
        <text class="arrow">></text>
      </view>

      <!-- 会员信息 -->
      <view class="member-info" v-if="isLoggedIn">
        <view class="member-level">
          <text class="level-text">黄金会员</text>
          <text class="level-desc">享受8.8折优惠</text>
        </view>
        <view class="member-benefits">
          <text class="benefit-item">🎫 优惠券</text>
          <text class="benefit-item">🏆 积分</text>
          <text class="benefit-item">🎁 礼品</text>
        </view>
      </view>
    </view>

    <!-- 订单区域 -->
    <view class="order-section">
      <view class="section-header" @click="goToOrderList">
        <view class="section-left">
          <text class="section-title">我的订单</text>
          <text class="section-desc">全部订单 ></text>
        </view>
        <view class="section-right">
          <text class="order-all">查看全部</text>
        </view>
      </view>
      
      <view class="order-icons">
        <view class="order-item" v-for="(item, index) in orderItems" :key="index" @click="goToOrderStatus(item.type)">
          <view class="order-icon">{{item.icon}}</view>
          <text class="order-text">{{item.name}}</text>
          <view class="order-badge" v-if="item.count > 0">{{item.count}}</view>
        </view>
      </view>
    </view>

    <!-- 服务区域 -->
    <view class="service-section">
      <view class="service-item" v-for="(item, index) in serviceItems" :key="index" @click="goToService(item)">
        <view class="service-icon">{{item.icon}}</view>
        <text class="service-text">{{item.name}}</text>
        <text class="arrow">></text>
      </view>
    </view>

    <!-- 推荐区域 -->
    <view class="recommend-section">
      <view class="section-title">推荐商品</view>
      <view class="recommend-items">
        <view class="recommend-item" v-for="(item, index) in recommendProducts" :key="index" @click="goToProduct(item)">
          <image class="recommend-image" :src="item.image" mode="aspectFill"></image>
          <text class="recommend-name text-ellipsis">{{item.name}}</text>
          <text class="recommend-price">¥{{item.price}}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isLoggedIn: false,
      userInfo: {
        name: '张三',
        phone: '138****8888'
      },
      orderItems: [
        { name: '待付款', icon: '💰', type: 'unpaid', count: 2 },
        { name: '待发货', icon: '📦', type: 'unshipped', count: 0 },
        { name: '待收货', icon: '🚚', type: 'shipped', count: 1 },
        { name: '待评价', icon: '⭐', type: 'review', count: 3 }
      ],
      serviceItems: [
        { name: '收货地址', icon: '📍' },
        { name: '我的收藏', icon: '❤️' },
        { name: '优惠券', icon: '🎫' },
        { name: '客服中心', icon: '📞' },
        { name: '设置', icon: '⚙️' },
        { name: '关于我们', icon: 'ℹ️' }
      ],
      recommendProducts: [
        {
          id: 5,
          name: 'MacBook Pro',
          price: 12999,
          image: '/static/product/macbook.jpg'
        },
        {
          id: 6,
          name: 'iPad Pro',
          price: 6999,
          image: '/static/product/ipad.jpg'
        },
        {
          id: 7,
          name: 'Apple Watch',
          price: 2999,
          image: '/static/product/watch.jpg'
        }
      ]
    }
  },
  onLoad() {
    this.checkLoginStatus()
  },
  methods: {
    checkLoginStatus() {
      // 检查登录状态
      const token = uni.getStorageSync('token')
      this.isLoggedIn = !!token
      
      if (this.isLoggedIn) {
        this.loadUserInfo()
      }
    },
    loadUserInfo() {
      // 模拟加载用户信息
      const userInfo = uni.getStorageSync('userInfo')
      if (userInfo) {
        this.userInfo = JSON.parse(userInfo)
      }
    },
    goToLogin() {
      uni.navigateTo({
        url: '/pages/login/index'
      })
    },
    goToOrderList() {
      uni.navigateTo({
        url: '/pages/order/list'
      })
    },
    goToOrderStatus(type) {
      uni.navigateTo({
        url: `/pages/order/list?type=${type}`
      })
    },
    goToService(item) {
      uni.showToast({
        title: `进入${item.name}`,
        icon: 'none'
      })
    },
    goToProduct(product) {
      uni.navigateTo({
        url: `/pages/product/detail?id=${product.id}`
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

.user-header {
  background: linear-gradient(135deg, #FF6B6B, #FF8E53);
  padding: 40rpx 30rpx;
  
  .user-info {
    display: flex;
    align-items: center;
    margin-bottom: 30rpx;
    
    .avatar {
      width: 120rpx;
      height: 120rpx;
      border-radius: 60rpx;
      background-color: rgba(255, 255, 255, 0.2);
      display: flex;
      justify-content: center;
      align-items: center;
      margin-right: 30rpx;
      
      .avatar-icon {
        font-size: 48rpx;
        color: #fff;
      }
    }
    
    .user-detail {
      flex: 1;
      
      .user-name {
        display: block;
        font-size: 36rpx;
        font-weight: 500;
        color: #fff;
        margin-bottom: 10rpx;
      }
      
      .user-desc {
        display: block;
        font-size: 28rpx;
        color: rgba(255, 255, 255, 0.8);
      }
    }
    
    .arrow {
      color: rgba(255, 255, 255, 0.8);
      font-size: 32rpx;
    }
  }
  
  .member-info {
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 16rpx;
    padding: 30rpx;
    
    .member-level {
      display: flex;
      align-items: center;
      margin-bottom: 20rpx;
      
      .level-text {
        font-size: 32rpx;
        font-weight: 500;
        color: #fff;
        margin-right: 20rpx;
      }
      
      .level-desc {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.8);
      }
    }
    
    .member-benefits {
      display: flex;
      gap: 30rpx;
      
      .benefit-item {
        font-size: 24rpx;
        color: rgba(255, 255, 255, 0.9);
      }
    }
  }
}

.order-section {
  margin: 20rpx;
  background-color: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30rpx;
    border-bottom: 1rpx solid #f5f5f5;
    padding-bottom: 20rpx;
    
    .section-left {
      .section-title {
        font-size: 32rpx;
        font-weight: 500;
        color: $uni-text-color;
        display: block;
        margin-bottom: 8rpx;
      }
      
      .section-desc {
        font-size: 24rpx;
        color: $uni-text-color-grey;
      }
    }
    
    .section-right {
      .order-all {
        font-size: 28rpx;
        color: $uni-text-color-grey;
      }
    }
  }
  
  .order-icons {
    display: flex;
    justify-content: space-between;
    
    .order-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
      
      .order-icon {
        width: 60rpx;
        height: 60rpx;
        background-color: #fff5f5;
        border-radius: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 32rpx;
        margin-bottom: 10rpx;
      }
      
      .order-text {
        font-size: 24rpx;
        color: $uni-text-color;
      }
      
      .order-badge {
        position: absolute;
        top: -5rpx;
        right: -5rpx;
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
}

.service-section {
  margin: 20rpx;
  background-color: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  
  .service-item {
    display: flex;
    align-items: center;
    padding: 20rpx 0;
    border-bottom: 1rpx solid #f5f5f5;
    
    &:last-child {
      border-bottom: none;
    }
    
    .service-icon {
      width: 50rpx;
      height: 50rpx;
      font-size: 32rpx;
      margin-right: 20rpx;
    }
    
    .service-text {
      flex: 1;
      font-size: 28rpx;
      color: $uni-text-color;
    }
    
    .arrow {
      color: $uni-text-color-grey;
      font-size: 28rpx;
    }
  }
}

.recommend-section {
  margin: 20rpx;
  background-color: #fff;
  border-radius: 12rpx;
  padding: 30rpx;
  
  .section-title {
    font-size: 32rpx;
    font-weight: 500;
    color: $uni-text-color;
    margin-bottom: 20rpx;
  }
  
  .recommend-items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20rpx;
    
    .recommend-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .recommend-image {
        width: 160rpx;
        height: 160rpx;
        border-radius: 8rpx;
        margin-bottom: 10rpx;
      }
      
      .recommend-name {
        font-size: 24rpx;
        color: $uni-text-color;
        margin-bottom: 8rpx;
        text-align: center;
      }
      
      .recommend-price {
        font-size: 24rpx;
        color: #FF6B6B;
        font-weight: 500;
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