Page({
  data: {
    pressure: 120,      // 压力（bar）
    flow: 15,           // 流量（L/min）
    num: 1,             // 喷嘴个数（n）
    nozzleDia: 1.36,     // 喷嘴孔径（mm）
    gunType: 'hard',     // 喷枪类型（hard/flexible）
    efficiency: 1.05    // 喷嘴效率η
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

  // 输入框输入事件（喷嘴个数）
  onNumInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ num: value });
  },

  // 清空喷嘴孔径
  onClearNozzleDia() {
    this.setData({ nozzleDia: 0 });
  },

  // 切换喷枪类型
  switchGunType(e) {
    const newType = e.detail.value;
    // 根据喷枪类型设置效率值
    let efficiency = 1.05;
    if (newType === 'hard') {
      efficiency = 1.05;  // 硬质：1.05~1.1
    } else if (newType === 'flexible') {
      efficiency = 1.2;  // 柔性：1.2~1.3，取中间值1.2
    }
    this.setData({ 
      gunType: newType,
      efficiency: efficiency 
    });
    // 切换后重新计算
    this.calculateNozzleDia();
  },

  // 计算喷嘴孔径
  calculateNozzleDia() {
    const { pressure, flow, num, efficiency } = this.data;
    
    // 喷嘴孔径计算公式：D = √(q / (0.658 * n * √p ))* η
    // D: 喷嘴直径（mm）, P: 压力（bar）, q: 流量（L/min）, n: 喷嘴个数, η: 喷嘴效率
    const pressureNum = parseFloat(pressure);
    const flowNum = parseFloat(flow);
    const numNum = parseFloat(num);
    const efficiencyNum = parseFloat(efficiency);
    
    if (isNaN(pressureNum) || isNaN(flowNum) || isNaN(numNum) || isNaN(efficiencyNum)) return;
    
    const nozzleDia = Math.sqrt(flowNum / (0.658 * numNum * Math.sqrt(pressureNum)))*efficiencyNum;
    const nozzleDiaFixed = parseFloat(nozzleDia.toFixed(2)); // 保留2位小数
    
    this.setData({ nozzleDia: nozzleDiaFixed });
  },

  // 点击"计算"按钮
  onCalculateTap() {
    this.calculateNozzleDia();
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