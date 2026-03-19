Page({
  data: {
    diameter: 18,          // 柱塞直径（mm）
    stroke: 10,            // 柱塞行程（mm）
    inputSpeed: 1450,      // 输入转速（rpm）
    speedRatio: 1.83,      // 速比（rpm）
    crankshaftSpeed: 792.35, // 曲轴转速（rpm）
    cylindernum: 2,          //缸数（缸）
    flow: 4.03 ,            // 理论流量（L/min）
  },

  // 输入框输入事件（柱塞直径）
  onDiameterInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ diameter: value });
  },

  // 输入框输入事件（柱塞行程）
  onStrokeInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ stroke: value });
  },

  // 输入框输入事件（输入转速）
  onInputSpeedInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ inputSpeed: value });
  },

  // 输入框输入事件（速比）
  onSpeedRatioInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ speedRatio: value });
  },

    // 输入框输入事件（缸数）
    oncylindernumInput(e) {
      let value = e.detail.value;
      // 如果是通过清除按钮触发，使用data-value
      if (e.currentTarget.dataset.value !== undefined) {
        value = e.currentTarget.dataset.value;
      }
      this.setData({ cylindernum: value });
    },

  // 清空曲轴转速
  onClearCrankshaftSpeed() {
    this.setData({ crankshaftSpeed: 0 });
  },

  // 清空流量值
  onClearFlow() {
    this.setData({ flow: 0 });

  },

  // 计算变速流量
  calculateFlowRate() {
    const { diameter, stroke, inputSpeed, speedRatio, cylindernum } = this.data;
    
    // 计算曲轴转速：曲轴转速 = 输入转速 / 速比
    const crankshaftSpeed = inputSpeed / speedRatio;
    const crankshaftSpeedFixed = parseFloat(crankshaftSpeed.toFixed(2)); // 保留2位小数
    
    // 理论流量计算公式：Q = (π * D² * S * N * Z) / (4 * 10^6) * 60
    // D: 直径（mm）, S: 行程（mm）, N: 转速（rpm）, Z:缸数（缸）
    const flow = (Math.PI * Math.pow(diameter, 2) * stroke * crankshaftSpeedFixed * cylindernum) / (4 * 1000000) ;
    const flowFixed = parseFloat(flow.toFixed(2)); // 保留2位小数
    
    this.setData({ 
      crankshaftSpeed: crankshaftSpeedFixed,
      flow: flowFixed,
    });
  },

  // 点击"计算"按钮
  onCalculateTap() {
    this. calculateFlowRate();
  },

  // 点击"返回"按钮
  onBackTap() {
    wx.navigateBack(
      {
        url: '/pages/ca/ca'
      }
    ); // 跳转到主页面ca
  }
});