// // index.js
// const defaultAvatarUrl = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

// Page({
//   data: {
//     motto: '水射流计算器',
//     userInfo: {
//       avatarUrl: defaultAvatarUrl,
//       nickName: '',
//     },
//     hasUserInfo: false,
//     canIUseGetUserProfile: wx.canIUse('getUserProfile'),
//     canIUseNicknameComp: wx.canIUse('input.type.nickname'),
//   },
//   // 在index.js的onShow中添加
// onShow() {
//   // 隐藏小房子按钮
//   wx.hideHomeButton()
// },
//   bindViewTap() {
//     wx.navigateTo({
//       url: '../ca/ca'
//     })
//   },
//   onChooseAvatar(e) {
//     const { avatarUrl } = e.detail
//     const { nickName } = this.data.userInfo
//     this.setData({
//       "userInfo.avatarUrl": avatarUrl,
//       hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
//     })
//   },
//   onInputChange(e) {
//     const nickName = e.detail.value
//     const { avatarUrl } = this.data.userInfo
//     this.setData({
//       "userInfo.nickName": nickName,
//       hasUserInfo: nickName && avatarUrl && avatarUrl !== defaultAvatarUrl,
//     })
//   },
//   getUserProfile(e) {
//     // 推荐使用wx.getUserProfile获取用户信息，开发者每次通过该接口获取用户个人信息均需用户确认，开发者妥善保管用户快速填写的头像昵称，避免重复弹窗
//     wx.getUserProfile({
//       desc: '展示用户信息', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
//       success: (res) => {
//         console.log(res)
//         this.setData({
//           userInfo: res.userInfo,
//           hasUserInfo: true
//         })
//       }
//     })
//   },
// })


Page({
  data: {},
  
  onLoad() {
    // 页面加载时的初始化操作
  },
  onShow(){
     // 全局隐藏小房子
     wx.hideHomeButton()
  },
  
  // // 功率计算按钮点击事件
  // onPowerCalculate() {
  //   wx.showToast({
  //     title: '功率计算功能',
  //     icon: 'none'
  //   })
  //   实际应用中可导航到对应页面
  //   wx.navigateTo({
  //     url: '/pages/power-calculate/power-calculate'
  //   })
  // },
  
  
  // 流量计算按钮点击事件

// 功率计算按钮点击事件
onPowerCalculate() {
  // 直接跳转，移除延迟，避免超时问题
  wx.navigateTo({
    url: '/pages/power-calculate-1/power-calculate-1',
    fail: (err) => {
      wx.showToast({
        title: '页面跳转失败',
        icon: 'none'
      });
      console.error('功率计算页面跳转失败：', err);
    }
  });
},

  onFlowCalculate() {
    // 流量计算页面跳转
    wx.navigateTo({
      url: '/pages/flow-calculate/flow-calculate',
      fail: (err) => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
        console.error('流量计算页面跳转失败：', err);
      }
    });
  },
  
  // 变速流量计算按钮点击事件
  onFlowRateCalculate() {
    // 变速流量计算页面跳转
    wx.navigateTo({
      url: '/pages/flow-rate/flow-rate',
      fail: (err) => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
        console.error('变速流量计算页面跳转失败：', err);
      }
    });
  },
  
  // 喷嘴孔径计算按钮点击事件
  onNozzleDiaCalculate() {
    // 喷嘴孔径计算页面跳转
    wx.navigateTo({
      url: '/pages/nozzle-dia/nozzle-dia',
      fail: (err) => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
        console.error('喷嘴孔径计算页面跳转失败：', err);
      }
    });
  },
  
  // 喷嘴索引号计算按钮点击事件
  onNozzleIndexCalculate() {
    // 喷嘴索引号计算页面跳转
    wx.navigateTo({
      url: '/pages/nozzle-index/nozzle-index',
      fail: (err) => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
        console.error('喷嘴索引号计算页面跳转失败：', err);
      }
    });
  },
  
  // 后坐力计算按钮点击事件
  onReactionForceCalculate() {
    wx.showToast({
      title: '后坐力计算功能',
      icon: 'none'
    })
  },
  
  // 冲击力计算按钮点击事件
  onFlushingForceCalculate() {
    // 冲击力计算页面跳转
    wx.navigateTo({
      url: '/pages/flushing-force/flushing-force',
      fail: (err) => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
        console.error('冲击力计算页面跳转失败：', err);
      }
    });
  },
  
  // 单位换算按钮点击事件
  onConversion() {
    // 单位换算页面跳转
    wx.navigateTo({
      url: '/pages/conversion/conversion',
      fail: (err) => {
        wx.showToast({
          title: '页面跳转失败',
          icon: 'none'
        });
        console.error('单位换算页面跳转失败：', err);
      }
    });
  }
})
