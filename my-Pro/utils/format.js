/**
 * 格式化工具类
 */
export default {
  /**
   * 格式化时间戳
   * @param {number} timestamp 时间戳
   * @param {string} format 格式化模板
   * @returns {string}
   */
  formatDate(timestamp = Date.now(), format = 'YYYY-MM-DD HH:mm:ss') {
    const date = new Date(timestamp)
    
    const map = {
      'YYYY': date.getFullYear(),
      'YY': date.getFullYear().toString().slice(-2),
      'MM': (date.getMonth() + 1).toString().padStart(2, '0'),
      'M': date.getMonth() + 1,
      'DD': date.getDate().toString().padStart(2, '0'),
      'D': date.getDate(),
      'HH': date.getHours().toString().padStart(2, '0'),
      'H': date.getHours(),
      'mm': date.getMinutes().toString().padStart(2, '0'),
      'm': date.getMinutes(),
      'ss': date.getSeconds().toString().padStart(2, '0'),
      's': date.getSeconds(),
      'SSS': date.getMilliseconds().toString().padStart(3, '0'),
      'SS': date.getMilliseconds().toString().slice(0, 2),
      'S': date.getMilliseconds().toString().slice(0, 1)
    }
    
    return format.replace(/YYYY|YY|MM|M|DD|D|HH|H|mm|m|ss|s|SSS|SS|S/g, matched => {
      return map[matched]
    })
  },

  /**
   * 格式化金额
   * @param {number} amount 金额
   * @param {number} decimals 小数位数
   * @param {string} separator 千位分隔符
   * @returns {string}
   */
  formatMoney(amount, decimals = 2, separator = ',') {
    const num = parseFloat(amount) || 0
    const parts = num.toFixed(decimals).toString().split('.')
    const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    const decimalPart = parts[1] ? `.${parts[1]}` : ''
    
    return `¥${integerPart}${decimalPart}`
  },

  /**
   * 格式化文件大小
   * @param {number} bytes 字节数
   * @param {number} decimals 小数位数
   * @returns {string}
   */
  formatFileSize(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes'
    
    const k = 1024
    const dm = decimals < 0 ? 0 : decimals
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
  },

  /**
   * 格式化手机号
   * @param {string} phone 手机号
   * @returns {string}
   */
  formatPhone(phone) {
    if (!phone) return ''
    return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
  },

  /**
   * 格式化身份证号
   * @param {string} idCard 身份证号
   * @returns {string}
   */
  formatIdCard(idCard) {
    if (!idCard) return ''
    return idCard.replace(/(\d{4})\d{10}(\d{4})/, '$1**********$2')
  },

  /**
   * 格式化银行卡号
   * @param {string} cardNo 银行卡号
   * @returns {string}
   */
  formatBankCard(cardNo) {
    if (!cardNo) return ''
    // 每4位添加一个空格
    return cardNo.replace(/(\d{4})/g, '$1 ').trim()
  },

  /**
   * 数字转中文大写
   * @param {number} num 数字
   * @returns {string}
   */
  numberToChinese(num) {
    const chineseNums = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖']
    const chineseUnits = ['', '拾', '佰', '仟', '万', '拾', '佰', '仟', '亿']
    
    if (num === 0) return '零'
    
    let result = ''
    let numStr = Math.floor(num).toString()
    let len = numStr.length
    
    for (let i = 0; i < len; i++) {
      let digit = parseInt(numStr[i])
      let unitIndex = len - i - 1
      
      if (digit === 0) {
        if (i < len - 1 && numStr[i + 1] !== '0') {
          result += chineseNums[digit]
        }
      } else {
        result += chineseNums[digit] + chineseUnits[unitIndex]
      }
    }
    
    return result
  }
}