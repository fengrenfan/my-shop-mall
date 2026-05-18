/**
 * HTTP请求工具类
 */
class Request {
  constructor() {
    this.baseURL = ''
    this.timeout = 10000
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  }

  /**
   * 设置基础URL
   * @param {string} url 基础URL
   */
  setBaseURL(url) {
    this.baseURL = url
  }

  /**
   * 设置请求超时时间
   * @param {number} timeout 超时时间（毫秒）
   */
  setTimeout(timeout) {
    this.timeout = timeout
  }

  /**
   * 设置请求头
   * @param {object} headers 请求头对象
   */
  setHeaders(headers) {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers }
  }

  /**
   * 发送请求
   * @param {string} method 请求方法
   * @param {string} url 请求URL
   * @param {object} data 请求数据
   * @param {object} options 请求选项
   * @returns {Promise}
   */
  request(method, url, data = {}, options = {}) {
    return new Promise((resolve, reject) => {
      const fullUrl = this.baseURL + url
      const header = { ...this.defaultHeaders, ...options.header }
      
      // 显示loading
      if (options.loading !== false) {
        uni.showLoading({
          title: options.loadingText || '加载中...',
          mask: true
        })
      }

      // 设置超时
      const timeout = options.timeout || this.timeout

      uni.request({
        url: fullUrl,
        method: method,
        data: data,
        header: header,
        timeout: timeout,
        success: (res) => {
          // 隐藏loading
          uni.hideLoading()
          
          // 处理响应数据
          if (res.statusCode === 200) {
            if (res.data.code === 0) {
              resolve(res.data)
            } else {
              this.handleError(res.data.message || '请求失败')
              reject(res.data)
            }
          } else {
            this.handleError(`请求失败: ${res.statusCode}`)
            reject({
              code: res.statusCode,
              message: `请求失败: ${res.statusCode}`
            })
          }
        },
        fail: (err) => {
          // 隐藏loading
          uni.hideLoading()
          
          this.handleError('网络连接失败')
          reject(err)
        }
      })
    })
  }

  /**
   * GET请求
   * @param {string} url 请求URL
   * @param {object} params 请求参数
   * @param {object} options 请求选项
   * @returns {Promise}
   */
  get(url, params = {}, options = {}) {
    const queryString = this.buildQueryString(params)
    const fullUrl = queryString ? `${url}?${queryString}` : url
    return this.request('GET', fullUrl, {}, options)
  }

  /**
   * POST请求
   * @param {string} url 请求URL
   * @param {object} data 请求数据
   * @param {object} options 请求选项
   * @returns {Promise}
   */
  post(url, data = {}, options = {}) {
    return this.request('POST', url, data, options)
  }

  /**
   * PUT请求
   * @param {string} url 请求URL
   * @param {object} data 请求数据
   * @param {object} options 请求选项
   * @returns {Promise}
   */
  put(url, data = {}, options = {}) {
    return this.request('PUT', url, data, options)
  }

  /**
   * DELETE请求
   * @param {string} url 请求URL
   * @param {object} options 请求选项
   * @returns {Promise}
   */
  delete(url, options = {}) {
    return this.request('DELETE', url, {}, options)
  }

  /**
   * 构建查询字符串
   * @param {object} params 参数对象
   * @returns {string}
   */
  buildQueryString(params) {
    return Object.keys(params)
      .filter(key => params[key] !== undefined && params[key] !== null)
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
      .join('&')
  }

  /**
   * 处理错误
   * @param {string} message 错误消息
   */
  handleError(message) {
    uni.showToast({
      title: message,
      icon: 'none',
      duration: 3000
    })
  }
}

// 创建实例
const http = new Request()

export default http