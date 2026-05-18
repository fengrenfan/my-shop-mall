<template>
  <view 
    class="my-button"
    :class="[
      sizeClass,
      typeClass,
      { disabled: disabled },
      { block: block }
    ]"
    :style="buttonStyle"
    @click="handleClick"
  >
    <slot></slot>
  </view>
</template>

<script>
export default {
  name: 'MyButton',
  props: {
    type: {
      type: String,
      default: 'primary',
      validator: function(value) {
        return ['primary', 'success', 'warning', 'error', 'info'].includes(value)
      }
    },
    size: {
      type: String,
      default: 'default',
      validator: function(value) {
        return ['mini', 'small', 'default', 'large'].includes(value)
      }
    },
    disabled: {
      type: Boolean,
      default: false
    },
    block: {
      type: Boolean,
      default: false
    },
    round: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    sizeClass() {
      return `btn-${this.size}`
    },
    typeClass() {
      return `btn-${this.type}`
    },
    buttonStyle() {
      const style = {}
      if (this.block) {
        style.width = '100%'
      }
      if (this.round) {
        style.borderRadius = '50rpx'
      }
      return style
    }
  },
  methods: {
    handleClick() {
      if (!this.disabled && !this.loading) {
        this.$emit('click')
      }
    }
  }
}
</script>

<style scoped lang="scss">
@import '@/uni.scss';

.my-button {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border-radius: 8rpx;
  border: none;
  font-size: 28rpx;
  transition: all 0.3s ease;
  user-select: none;

  &.btn-mini {
    padding: 10rpx 20rpx;
    font-size: 24rpx;
  }

  &.btn-small {
    padding: 16rpx 32rpx;
    font-size: 26rpx;
  }

  &.btn-default {
    padding: 20rpx 40rpx;
    font-size: 28rpx;
  }

  &.btn-large {
    padding: 24rpx 48rpx;
    font-size: 30rpx;
  }

  &.btn-primary {
    background-color: $uni-primary;
    color: #ffffff;
    
    &:active {
      opacity: 0.8;
    }
  }

  &.btn-success {
    background-color: $uni-success;
    color: #ffffff;
    
    &:active {
      opacity: 0.8;
    }
  }

  &.btn-warning {
    background-color: $uni-warning;
    color: #ffffff;
    
    &:active {
      opacity: 0.8;
    }
  }

  &.btn-error {
    background-color: $uni-error;
    color: #ffffff;
    
    &:active {
      opacity: 0.8;
    }
  }

  &.btn-info {
    background-color: $uni-info;
    color: #ffffff;
    
    &:active {
      opacity: 0.8;
    }
  }

  &.disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &.block {
    display: flex;
  }
}
</style>