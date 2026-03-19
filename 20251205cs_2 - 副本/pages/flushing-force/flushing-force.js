Page({
  data: {
    pressure: 180,    // 压力（bar）
    flow: 20,         // 流量（L/min）
    velocity: 0,      // 速度（m/s）
    force: 0,         // 冲击力（N）
    forceKgf: 0       // 冲击力（kgf）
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

  // 清空速度
  onClearVelocity() {
    this.setData({ velocity: 0 });
  },

  // 清空冲击力
  onClearForce() {
    this.setData({ force: 0 });
  },

  // 清空冲击力(公斤力)
  onClearForceKgf() {
    this.setData({ forceKgf: 0 });
  },

  // 计算冲击力
  calculateForce() {
    const { pressure, flow } = this.data;
    
    // 1. 计算速度：v = √(2 × 压力(Pa) / 1000)
    // 压力(Pa) = 压力(bar) × 100000
    const pressurePa = pressure * 100000;
    const velocity = Math.sqrt((2 * pressurePa) / 1000);
    const velocityFixed = parseFloat(velocity.toFixed(2)); // 保留2位小数
    
    // 2. 计算流量：Q = 流量(L/min) × 0.000016667 (转换为 m³/s)
    const flowM3s = flow * 0.000016667;
    
    // 3. 计算冲击力：F = pQv
    // p = 1000 kg/m³ (水的密度)
    const force = 1000 * flowM3s * velocity;
    const forceFixed = parseFloat(force.toFixed(2)); // 保留2位小数
    
    // 4. 转换为公斤力：1 kgf ≈ 9.81 N
    const forceKgf = force / 9.81;
    const forceKgfFixed = parseFloat(forceKgf.toFixed(2)); // 保留2位小数
    
    this.setData({ 
      velocity: velocityFixed,
      force: forceFixed,
      forceKgf: forceKgfFixed 
    });
  },

  // 点击"计算"按钮
  onCalculateTap() {
    this.calculateForce();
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