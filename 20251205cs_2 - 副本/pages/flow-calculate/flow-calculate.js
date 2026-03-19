Page({
  data: {
    diameter: 22,    // 柱塞直径（mm）
    stroke: 22,       // 曲轴行程（mm）
    speed: 1450,      // 曲轴转速（rpm）
    cylindernum:2,    //缸数（缸）
    flow: 24.25,     // 理论流量（L/min）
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

  // 输入框输入事件（曲轴行程）
  onStrokeInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ stroke: value });
  },

  // 输入框输入事件（曲轴转速）
  onSpeedInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ speed: value });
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

  // 清空流量值
  onClearFlow() {
    this.setData({ flow: 0 });
  },


  // 计算流量
  calculateFlow() {
    const { diameter, stroke, speed, cylindernum } = this.data;
    // 理论流量计算公式：Q = (π * D² * S * N * Z ) / (4 * 10^6) * 6
    // D: 直径（mm）, S: 行程（mm）, N: 转速（rpm）, Z:缸数（缸）
    const flow = (Math.PI * Math.pow(diameter, 2) * stroke * speed * cylindernum ) / (4 * 1000000);
    const flowFixed = parseFloat(flow.toFixed(2)); // 保留2位小数

    this.setData({
       flow: flowFixed,
    });
  },

  // 点击"计算"按钮
  onCalculateTap() {
    this.calculateFlow();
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