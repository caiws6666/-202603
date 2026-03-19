// app.js
App({
  onShow(){
            // 全局隐藏小房子
            wx.hideHomeButton()
  },
  onLaunch() {
        // 全局隐藏小房子
        wx.hideHomeButton()

    // 登录
    wx.login({
      success: res => {
        console.log("455")// 发送 res.code 到后台换取 openId, sessionKey, unionId
      }
    })
    // if (false) { // __DEV__是小程序自带的环境变量，开发环境为true，生产环境为false
    //   wx.reLaunch({
    //     url: '/pages/ca/ca' // 替换为你要调试的页面路径
    //     // url: '/pages/power-calculate/power-calculate'
    //   })
    // }
  },
  globalData: {
    userInfo: null
  },

})
