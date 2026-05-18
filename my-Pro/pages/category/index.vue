<template>
  <view class="container">
    <!-- 左侧分类导航 -->
    <view class="category-nav">
      <scroll-view scroll-y style="height: 100%;">
        <view 
          class="nav-item" 
          v-for="(category, index) in categories" 
          :key="index"
          :class="{ active: currentCategory === index }"
          @click="switchCategory(index)"
        >
          <text class="nav-text">{{category.name}}</text>
        </view>
      </scroll-view>
    </view>

    <!-- 右侧商品列表 -->
    <view class="category-content">
      <scroll-view scroll-y class="product-list" @scrolltolower="loadMore">
        <!-- 当前分类的商品 -->
        <view class="product-item" v-for="(product, index) in currentProducts" :key="index" @click="goToProduct(product)">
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

        <!-- 加载更多 -->
        <view class="loading" v-if="loading">
          <text>加载中...</text>
        </view>

        <view class="no-more" v-if="noMore">
          <text>没有更多商品了</text>
        </view>

        <view class="empty" v-if="currentProducts.length === 0">
          <text>该分类暂无商品</text>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      currentCategory: 0,
      categories: [
        { name: '全部', id: 0 },
        { name: '手机数码', id: 1 },
        { name: '服装鞋包', id: 2 },
        { name: '家居生活', id: 3 },
        { name: '美妆护肤', id: 4 },
        { name: '食品生鲜', id: 5 },
        { name: '运动户外', id: 6 },
        { name: '图书音像', id: 7 },
        { name: '母婴用品', id: 8 },
        { name: '办公文具', id: 9 },
        { name: '汽车用品', id: 10 },
        { name: '珠宝首饰', id: 11 }
      ],
      products: [],
      currentProducts: [],
      page: 1,
      loading: false,
      noMore: false
    }
  },
  onLoad() {
    this.loadProducts()
  },
  onPullDownRefresh() {
    this.page = 1
    this.noMore = false
    this.loadProducts()
  },
  methods: {
    switchCategory(index) {
      if (this.currentCategory === index) return
      this.currentCategory = index
      this.page = 1
      this.noMore = false
      this.loadProducts()
    },
    loadProducts() {
      if (this.loading) return
      
      this.loading = true
      setTimeout(() => {
        // 模拟加载商品数据
        const newProducts = []
        const category = this.categories[this.currentCategory]
        
        // 根据分类生成不同的商品
        for (let i = 0; i < 10; i++) {
          const product = {
            id: this.page * 10 + i,
            name: `${category.name}商品 ${this.page}-${i + 1}`,
            desc: `这是${category.name}商品的描述`,
            price: Math.floor(Math.random() * 5000) + 100,
            originalPrice: Math.floor(Math.random() * 6000) + 200,
            image: '/static/product/default.jpg'
          }
          newProducts.push(product)
        }
        
        if (this.page === 1) {
          this.products = newProducts
          this.currentProducts = newProducts
        } else {
          this.products = [...this.products, ...newProducts]
          this.currentProducts = [...this.products]
        }
        
        this.page++
        this.loading = false
        
        // 模拟没有更多数据的情况
        if (this.page > 3) {
          this.noMore = true
        }
        
        uni.stopPullDownRefresh()
        
        uni.showToast({
          title: `加载成功，共${this.currentProducts.length}件商品`,
          icon: 'success'
        })
      }, 1000)
    },
    loadMore() {
      if (!this.noMore && !this.loading) {
        this.loadProducts()
      }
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
  display: flex;
  height: 100vh;
  background-color: #f5f5f5;
}

.category-nav {
  width: 200rpx;
  background-color: #fff;
  border-right: 1rpx solid #e5e5e5;
  
  .nav-item {
    height: 100rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    border-bottom: 1rpx solid #f5f5f5;
    
    &.active {
      background-color: #fff5f5;
      border-left: 6rpx solid #FF6B6B;
      
      .nav-text {
        color: #FF6B6B;
        font-weight: 500;
      }
    }
    
    .nav-text {
      font-size: 28rpx;
      color: #666;
    }
  }
}

.category-content {
  flex: 1;
  background-color: #f5f5f5;
  
  .product-list {
    height: 100%;
    padding: 20rpx;
    
    .product-item {
      background-color: #fff;
      border-radius: 12rpx;
      margin-bottom: 20rpx;
      padding: 20rpx;
      display: flex;
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
      
      &:last-child {
        margin-bottom: 0;
      }
      
      .product-image {
        width: 160rpx;
        height: 160rpx;
        border-radius: 8rpx;
        margin-right: 20rpx;
      }
      
      .product-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        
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
    
    .loading,
    .no-more,
    .empty {
      text-align: center;
      padding: 40rpx;
      color: #999;
      font-size: 28rpx;
    }
  }
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>