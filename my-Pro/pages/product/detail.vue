<template>
  <view class="container">
    <!-- 商品图片轮播 -->
    <view class="product-gallery">
      <swiper class="gallery-swiper" indicator-dots circular autoplay interval="3000">
        <swiper-item v-for="(image, index) in product.images" :key="index">
          <image class="gallery-image" :src="image" mode="aspectFill"></image>
        </swiper-item>
      </swiper>
    </view>

    <!-- 商品基本信息 -->
    <view class="product-info">
      <view class="product-title">{{product.name}}</view>
      <view class="product-desc">{{product.desc}}</view>
      <view class="product-price">
        <text class="current-price">¥{{product.price}}</text>
        <text class="original-price">¥{{product.originalPrice}}</text>
        <text class="discount">{{product.discount}}折</text>
      </view>
      <view class="product-sales">
        <text>已售 {{product.sales}} 件</text>
        <text>库存 {{product.stock}} 件</text>
      </view>
    </view>

    <!-- 商品规格选择 -->
    <view class="product-specs">
      <view class="spec-item">
        <text class="spec-title">规格</text>
        <view class="spec-options">
          <view 
            class="spec-option" 
            v-for="(option, index) in product.specs" 
            :key="index"
            :class="{ active: selectedSpec === option }"
            @click="selectSpec(option)"
          >
            {{option}}
          </view>
        </view>
      </view>
    </view>

    <!-- 商品详情 -->
    <view class="product-details">
      <view class="section-title">商品详情</view>
      <view class="detail-content">
        <text>{{product.detail}}</text>
        <image class="detail-image" v-for="(image, index) in product.detailImages" :key="index" :src="image" mode="widthFix"></image>
      </view>
    </view>

    <!-- 底部操作栏 -->
    <view class="bottom-bar">
      <view class="left-actions">
        <view class="action-item" @click="toggleFavorite">
          <text class="action-icon">{{isFavorite ? '❤️' : '🤍'}}</text>
          <text class="action-text">收藏</text>
        </view>
        <view class="action-item" @click="goToCart">
          <text class="action-icon">🛒</text>
          <text class="action-text">购物车</text>
        </view>
        <view class="action-item" @click="goToShop">
          <text class="action-icon">🏪</text>
          <text class="action-text">店铺</text>
        </view>
      </view>
      <view class="right-actions">
        <button class="join-cart-btn" @click="joinCart">加入购物车</button>
        <button class="buy-btn" @click="buyNow">立即购买</button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      productId: '',
      product: {
        id: 1,
        name: 'iPhone 15 Pro Max',
        desc: '钛金属设计，超强性能，专业级摄影系统',
        price: 9999,
        originalPrice: 11999,
        discount: 8.3,
        sales: 1520,
        stock: 100,
        images: [
          '/static/product/iphone1.jpg',
          '/static/product/iphone2.jpg',
          '/static/product/iphone3.jpg',
          '/static/product/iphone4.jpg'
        ],
        specs: ['256GB', '512GB', '1TB'],
        selectedSpec: '256GB',
        detail: 'iPhone 15 Pro Max 搭载强大的 A17 Pro 芯片，带来前所未有的性能体验。钛金属机身设计，更轻更坚固。专业级摄像头系统，让你轻松拍摄电影级视频。',
        detailImages: [
          '/static/product/detail1.jpg',
          '/static/product/detail2.jpg',
          '/static/product/detail3.jpg'
        ]
      },
      isFavorite: false
    }
  },
  onLoad(options) {
    this.productId = options.id || '1'
    this.loadProduct()
  },
  methods: {
    loadProduct() {
      // 模拟加载商品数据
      setTimeout(() => {
        uni.showToast({
          title: '商品加载成功',
          icon: 'success'
        })
      }, 500)
    },
    selectSpec(spec) {
      this.product.selectedSpec = spec
    },
    toggleFavorite() {
      this.isFavorite = !this.isFavorite
      const message = this.isFavorite ? '收藏成功' : '取消收藏'
      uni.showToast({
        title: message,
        icon: 'success'
      })
    },
    goToCart() {
      uni.switchTab({
        url: '/pages/cart/index'
      })
    },
    goToShop() {
      uni.showToast({
        title: '进入店铺',
        icon: 'none'
      })
    },
    joinCart() {
      // 保存商品到购物车
      const cartItem = {
        id: this.product.id,
        name: this.product.name,
        desc: this.product.desc,
        price: this.product.price,
        originalPrice: this.product.originalPrice,
        image: this.product.images[0],
        quantity: 1,
        selected: true,
        spec: this.product.selectedSpec
      }
      
      // 获取现有购物车数据
      let cartItems = []
      try {
        const cartData = uni.getStorageSync('cartItems')
        if (cartData) {
          cartItems = JSON.parse(cartData)
        }
      } catch (e) {
        console.error('读取购物车数据失败:', e)
      }
      
      // 添加新商品
      cartItems.push(cartItem)
      uni.setStorageSync('cartItems', JSON.stringify(cartItems))
      
      uni.showToast({
        title: '已加入购物车',
        icon: 'success'
      })
      
      // 询问是否跳转到购物车
      setTimeout(() => {
        uni.showModal({
          title: '提示',
          content: '是否去购物车查看？',
          success: (res) => {
            if (res.confirm) {
              uni.switchTab({
                url: '/pages/cart/index'
              })
            }
          }
        })
      }, 1500)
    },
    buyNow() {
      // 直接购买流程
      const orderItem = {
        id: this.product.id,
        name: this.product.name,
        desc: this.product.desc,
        price: this.product.price,
        image: this.product.images[0],
        quantity: 1,
        spec: this.product.selectedSpec
      }
      
      // 保存订单商品到本地
      uni.setStorageSync('orderItems', JSON.stringify([orderItem]))
      
      // 跳转到订单确认页面
      uni.navigateTo({
        url: '/pages/order/checkout'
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

.product-gallery {
  height: 600rpx;
  background-color: #fff;
  
  .gallery-swiper {
    height: 100%;
    
    .gallery-image {
      width: 100%;
      height: 100%;
    }
  }
}

.product-info {
  background-color: #fff;
  padding: 30rpx;
  
  .product-title {
    font-size: 36rpx;
    font-weight: bold;
    color: $uni-text-color;
    margin-bottom: 16rpx;
    line-height: 1.4;
  }
  
  .product-desc {
    font-size: 28rpx;
    color: $uni-text-color-grey;
    margin-bottom: 20rpx;
    line-height: 1.4;
  }
  
  .product-price {
    display: flex;
    align-items: baseline;
    margin-bottom: 20rpx;
    
    .current-price {
      font-size: 40rpx;
      font-weight: bold;
      color: #FF6B6B;
      margin-right: 16rpx;
    }
    
    .original-price {
      font-size: 28rpx;
      color: $uni-text-color-grey;
      text-decoration: line-through;
      margin-right: 16rpx;
    }
    
    .discount {
      font-size: 24rpx;
      color: #FF6B6B;
      background-color: #fff5f5;
      padding: 4rpx 12rpx;
      border-radius: 20rpx;
    }
  }
  
  .product-sales {
    display: flex;
    gap: 40rpx;
    font-size: 24rpx;
    color: $uni-text-color-grey;
  }
}

.product-specs {
  background-color: #fff;
  margin: 20rpx 0;
  padding: 30rpx;
  
  .spec-item {
    .spec-title {
      font-size: 28rpx;
      color: $uni-text-color;
      margin-bottom: 20rpx;
      display: block;
    }
    
    .spec-options {
      display: flex;
      flex-wrap: wrap;
      gap: 20rpx;
      
      .spec-option {
        padding: 16rpx 30rpx;
        border: 2rpx solid #e5e5e5;
        border-radius: 8rpx;
        font-size: 28rpx;
        color: #666;
        background-color: #fff;
        
        &.active {
          border-color: #FF6B6B;
          color: #FF6B6B;
          background-color: #fff5f5;
        }
      }
    }
  }
}

.product-details {
  background-color: #fff;
  
  .section-title {
    font-size: 32rpx;
    font-weight: 500;
    color: $uni-text-color;
    padding: 30rpx 30rpx 20rpx;
    display: block;
  }
  
  .detail-content {
    padding: 0 30rpx 30rpx;
    
    text {
      font-size: 28rpx;
      color: $uni-text-color;
      line-height: 1.6;
      margin-bottom: 30rpx;
      display: block;
    }
    
    .detail-image {
      width: 100%;
      margin-bottom: 30rpx;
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
  
  .left-actions {
    display: flex;
    gap: 40rpx;
    
    .action-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .action-icon {
        font-size: 36rpx;
        margin-bottom: 4rpx;
      }
      
      .action-text {
        font-size: 24rpx;
        color: $uni-text-color-grey;
      }
    }
  }
  
  .right-actions {
    display: flex;
    gap: 20rpx;
    
    .join-cart-btn,
    .buy-btn {
      padding: 16rpx 40rpx;
      border-radius: 50rpx;
      font-size: 28rpx;
      border: none;
      min-width: 160rpx;
    }
    
    .join-cart-btn {
      background-color: #FF6B6B;
      color: #fff;
    }
    
    .buy-btn {
      background-color: #FF8E53;
      color: #fff;
    }
  }
}
</style>