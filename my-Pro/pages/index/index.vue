<template>
  <view class="container">
    <!-- 顶部搜索栏 -->
    <view class="search-bar">
      <view class="search-input" @click="goToSearch">
        <text class="search-icon">🔍</text>
        <text class="search-text">搜索商品</text>
      </view>
    </view>

    <!-- 轮播图 -->
    <swiper class="banner" indicator-dots autoplay circular interval="3000">
      <swiper-item v-for="(banner, index) in banners" :key="index">
        <image class="banner-image" :src="banner.image" mode="aspectFill" @click="goToBanner(banner)"></image>
      </swiper-item>
    </swiper>

    <!-- 导航菜单 -->
    <view class="nav-menu">
      <view class="nav-item" v-for="(item, index) in navItems" :key="index" @click="goToNav(item)">
        <image class="nav-icon" :src="item.icon"></image>
        <text class="nav-text">{{item.name}}</text>
      </view>
    </view>

    <!-- 商品分类 -->
    <view class="section-title">热门分类</view>
    <view class="category-section">
      <view class="category-item" v-for="(category, index) in categories" :key="index" @click="goToCategory(category)">
        <image class="category-image" :src="category.icon"></image>
        <text class="category-name">{{category.name}}</text>
      </view>
    </view>

    <!-- 推荐商品 -->
    <view class="section-title">推荐商品</view>
    <view class="product-section">
      <view class="product-item" v-for="(product, index) in products" :key="index" @click="goToProduct(product)">
        <image class="product-image" :src="product.image" mode="aspectFill"></image>
        <view class="product-info">
          <text class="product-name text-ellipsis">{{product.name}}</text>
          <text class="product-desc text-ellipsis">{{product.desc}}</text>
          <view class="product-price">
            <text class="price">¥{{product.price}}</text>
            <text class="original-price">¥{{product.originalPrice}}</text>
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
      title: '商城首页',
      banners: [
        { image: '/static/banner1.jpg', url: '/pages/product/detail' },
        { image: '/static/banner2.jpg', url: '/pages/category/index' },
        { image: '/static/banner3.jpg', url: '/pages/index/index' }
      ],
      navItems: [
        { name: '新品上市', icon: '/static/nav/new.png', url: '/pages/index/index' },
        { name: '热销爆款', icon: '/static/nav/hot.png', url: '/pages/index/index' },
        { name: '限时优惠', icon: '/static/nav/sale.png', url: '/pages/index/index' },
        { name: '品牌专区', icon: '/static/nav/brand.png', url: '/pages/index/index' }
      ],
      categories: [
        { name: '手机数码', icon: '/static/category/phone.png', url: '/pages/category/index' },
        { name: '服装鞋包', icon: '/static/category/clothes.png', url: '/pages/category/index' },
        { name: '家居生活', icon: '/static/category/home.png', url: '/pages/category/index' },
        { name: '美妆护肤', icon: '/static/category/beauty.png', url: '/pages/category/index' },
        { name: '食品生鲜', icon: '/static/category/food.png', url: '/pages/category/index' },
        { name: '运动户外', icon: '/static/category/sport.png', url: '/pages/category/index' }
      ],
      products: [
        {
          id: 1,
          name: 'iPhone 15 Pro',
          desc: '钛金属设计，超强性能',
          price: 7999,
          originalPrice: 8999,
          image: '/static/product/iphone.jpg',
          url: '/pages/product/detail'
        },
        {
          id: 2,
          name: '华为Mate 60',
          desc: '麒麟芯片，摄影大师',
          price: 6999,
          originalPrice: 7999,
          image: '/static/product/huawei.jpg',
          url: '/pages/product/detail'
        },
        {
          id: 3,
          name: '小米14',
          desc: '徕卡影像，旗舰体验',
          price: 4299,
          originalPrice: 4699,
          image: '/static/product/xiaomi.jpg',
          url: '/pages/product/detail'
        },
        {
          id: 4,
          name: 'OPPO Find X6',
          desc: '哈苏影像，超级夜景',
          price: 5999,
          originalPrice: 6999,
          image: '/static/product/oppo.jpg',
          url: '/pages/product/detail'
        }
      ]
    }
  },
  onLoad() {
    console.log('商城首页加载')
  },
  onPullDownRefresh() {
    // 模拟下拉刷新
    setTimeout(() => {
      uni.stopPullDownRefresh()
      uni.showToast({
        title: '刷新成功',
        icon: 'success'
      })
    }, 1000)
  },
  methods: {
    goToSearch() {
      uni.navigateTo({
        url: '/pages/search/index'
      })
    },
    goToBanner(banner) {
      if (banner.url) {
        uni.navigateTo({
          url: banner.url
        })
      }
    },
    goToNav(item) {
      uni.showToast({
        title: `进入${item.name}`,
        icon: 'none'
      })
    },
    goToCategory(category) {
      uni.showToast({
        title: `查看${category.name}`,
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
  padding-bottom: 20rpx;
  background-color: $uni-bg-color;
}

.search-bar {
  padding: 20rpx 30rpx;
  background-color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
  
  .search-input {
    background-color: $uni-bg-color-grey;
    border-radius: 50rpx;
    padding: 16rpx 30rpx;
    display: flex;
    align-items: center;
    
    .search-icon {
      font-size: 28rpx;
      margin-right: 16rpx;
    }
    
    .search-text {
      font-size: 28rpx;
      color: $uni-text-color-grey;
    }
  }
}

.banner {
  height: 300rpx;
  margin-bottom: 20rpx;
  
  .banner-image {
    width: 100%;
    height: 100%;
  }
}

.nav-menu {
  display: flex;
  background-color: #fff;
  padding: 30rpx 20rpx;
  margin-bottom: 20rpx;
  
  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    
    .nav-icon {
      width: 80rpx;
      height: 80rpx;
      margin-bottom: 10rpx;
      background-color: $uni-bg-color-grey;
      border-radius: 40rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    .nav-text {
      font-size: 24rpx;
      color: $uni-text-color;
    }
  }
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: $uni-text-color;
  padding: 30rpx 30rpx 20rpx;
  background-color: #fff;
}

.category-section {
  display: flex;
  flex-wrap: wrap;
  background-color: #fff;
  padding: 20rpx;
  margin-bottom: 20rpx;
  
  .category-item {
    width: 33.33%;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20rpx;
    
    .category-image {
      width: 100rpx;
      height: 100rpx;
      margin-bottom: 10rpx;
      background-color: $uni-bg-color-grey;
      border-radius: 50rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    
    .category-name {
      font-size: 24rpx;
      color: $uni-text-color;
    }
  }
}

.product-section {
  background-color: #fff;
  padding: 20rpx;
  
  .product-item {
    display: flex;
    background-color: #fff;
    border-radius: 12rpx;
    margin-bottom: 20rpx;
    overflow: hidden;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
    
    &:last-child {
      margin-bottom: 0;
    }
    
    .product-image {
      width: 200rpx;
      height: 200rpx;
      flex-shrink: 0;
    }
    
    .product-info {
      flex: 1;
      padding: 20rpx;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      
      .product-name {
        font-size: 28rpx;
        font-weight: 500;
        color: $uni-text-color;
        margin-bottom: 10rpx;
        line-height: 1.4;
      }
      
      .product-desc {
        font-size: 24rpx;
        color: $uni-text-color-grey;
        margin-bottom: 20rpx;
        line-height: 1.3;
      }
      
      .product-price {
        display: flex;
        align-items: baseline;
        
        .price {
          font-size: 32rpx;
          font-weight: bold;
          color: #FF6B6B;
          margin-right: 10rpx;
        }
        
        .original-price {
          font-size: 24rpx;
          color: $uni-text-color-grey;
          text-decoration: line-through;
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