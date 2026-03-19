Page({
  data: {
    pressure: 12,    // 压力（bar）
    flow: 23,        // 流量（L/min）
    power: 0.55,     // 计算结果（kW）
    unit: 'kW'       // 当前单位（kW/HP）
  },

  // 输入框输入事件（压力）
  onPressureInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ pressure: value });
  },

  // 输入框输入事件（流量）
  onFlowInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ flow: value });
  },

  // 清空功率值
  onClearPower() {
    this.setData({ power: 0 });
  },

  // 切换单位（kW/HP）
  switchUnit(e) {
    const newUnit = e.detail.value;
    this.setData({ unit: newUnit });
    // 切换后重新计算
    this.calculatePower();
  },

  // 计算功率
  calculatePower() {
    const { pressure, flow, unit } = this.data;
    // 功率计算公式（液压功率：P = (压力bar × 流量L/min) / 600）
    let powerKW = (pressure * flow) / 600 / 0.85;
    powerKW = parseFloat(powerKW.toFixed(2)); // 保留2位小数
    let result = powerKW;
    if (unit === 'HP') {
      // 1kW ≈ 1.341马力
      result = parseFloat((powerKW * 1.341).toFixed(2));
    }

    this.setData({ power: result });
  },

  // 点击"计算"按钮
  onCalculateTap() {
    this.calculatePower();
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